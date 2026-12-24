/**
 * GitHub REST API client with request timeout, strict boundary validation,
 * relevance-based repository ranking, and normalized error reporting.
 */

import { SITE_CONFIG } from "../config/site.js";

const RELEVANCE_TOPICS = new Set([
  "llm-security",
  "cybersecurity",
  "owasp-llm",
  "prompt-injections",
  "fastapi",
  "faiss-vector-search",
  "rag",
  "rag-pipeline",
  "machine-learning",
  "deep-learning",
  "tensorflow",
  "neural-network",
  "attention-mechanism",
  "predictive-maintenance",
  "blockchain",
  "hyperledger-fabric",
  "mern",
  "mongodb-atlas",
  "cloudinary",
  "cloud",
  "docker",
  "kubernetes",
  "aws",
  "gcp",
]);

const REPO_OVERRIDES = {
  "SIH-2025": {
    name: "offline-multimodal-rag-safety",
    description:
      "Offline multimodal Retrieval-Augmented Generation pipeline paired with a blockchain-enabled tourist safety platform.",
  },
};

/**
 * Computes a deterministic relevance score so flagship AI, Security, Cloud,
 * and Full-Stack repositories automatically surface without hardcoded allowlists.
 * @param {object} repo
 * @returns {number}
 */
export function scoreRepo(repo) {
  let score = (repo.stargazers_count || 0) * 4;
  if (repo.homepage && !repo.homepage.includes("github.io")) score += 8;
  if (Array.isArray(repo.topics)) {
    for (const topic of repo.topics) {
      if (RELEVANCE_TOPICS.has(topic.toLowerCase())) score += 2;
    }
  }
  if (/research|journal|firewall|rag|predictive|flight|booking|parking|cloud/i.test(repo.name)) {
    score += 3;
  }
  if (/clone|todo|portfolio-html/i.test(repo.name)) {
    score -= 12;
  }
  return score;
}

/**
 * Validates and normalizes a raw GitHub repository JSON object.
 * @param {unknown} raw
 * @returns {object | null}
 */
export function normalizeRepo(raw) {
  if (!raw || typeof raw !== "object") return null;
  const r = /** @type {Record<string, unknown>} */ (raw);
  if (typeof r.name !== "string" || typeof r.html_url !== "string") return null;
  if (!r.html_url.startsWith("https://github.com/")) return null;

  const override = REPO_OVERRIDES[r.name];

  return {
    name: override?.name ?? r.name,
    rawName: r.name,
    description: override?.description ?? (typeof r.description === "string" ? r.description : ""),
    language: typeof r.language === "string" ? r.language : null,
    topics: Array.isArray(r.topics) ? r.topics.filter((t) => typeof t === "string") : [],
    stargazers_count: typeof r.stargazers_count === "number" ? r.stargazers_count : 0,
    forks_count: typeof r.forks_count === "number" ? r.forks_count : 0,
    html_url: r.html_url,
    homepage:
      typeof r.homepage === "string" && r.homepage.startsWith("https://")
        ? r.homepage
        : undefined,
    fork: Boolean(r.fork),
  };
}

/**
 * Executes a GET request with an explicit AbortController timeout.
 * @param {string} url
 * @param {AbortSignal} [callerSignal]
 * @param {number} [timeoutMs]
 */
async function fetchJsonWithTimeout(url, callerSignal, timeoutMs = SITE_CONFIG.githubTimeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error("timeout")), timeoutMs);

  const onCallerAbort = () => controller.abort(callerSignal?.reason);
  if (callerSignal) {
    if (callerSignal.aborted) {
      clearTimeout(timer);
      throw new DOMException("Aborted", "AbortError");
    }
    callerSignal.addEventListener("abort", onCallerAbort, { once: true });
  }

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (res.status === 403 || res.status === 429) {
      const err = new Error("GitHub API rate limit reached.");
      err.code = "RATE_LIMITED";
      throw err;
    }
    if (!res.ok) {
      const err = new Error(`GitHub API returned HTTP ${res.status}.`);
      err.code = "HTTP_ERROR";
      throw err;
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
    callerSignal?.removeEventListener("abort", onCallerAbort);
  }
}

/**
 * Fetches normalized profile stats and top-ranked non-fork repositories.
 * @param {string} username
 * @param {AbortSignal} [signal]
 */
export async function fetchGitHubSnapshot(username = SITE_CONFIG.githubUsername, signal) {
  const safeUser = encodeURIComponent(username.trim());
  const base = `https://api.github.com/users/${safeUser}`;

  const [profileRaw, reposRaw] = await Promise.all([
    fetchJsonWithTimeout(base, signal),
    fetchJsonWithTimeout(
      `${base}/repos?sort=updated&per_page=${SITE_CONFIG.githubFetchPageSize}`,
      signal
    ),
  ]);

  const publicRepos =
    profileRaw && typeof profileRaw.public_repos === "number" ? profileRaw.public_repos : 16;
  const followers =
    profileRaw && typeof profileRaw.followers === "number" ? profileRaw.followers : 9;

  const repos = Array.isArray(reposRaw)
    ? reposRaw
        .map(normalizeRepo)
        .filter((repo) => repo && !repo.fork && repo.rawName !== username)
        .sort((a, b) => scoreRepo(b) - scoreRepo(a))
        .slice(0, SITE_CONFIG.githubRepoLimit)
    : [];

  return { stats: { publicRepos, followers }, repos };
}
