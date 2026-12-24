/**
 * Pure intent-matching knowledge engine for the portfolio assistant.
 * Decoupled from React so it stays deterministic, fast, and unit-testable.
 */

import { PROFILE, EXPERIENCE, PROJECTS, RESEARCH, SKILLS, LEADERSHIP, CERTIFICATIONS } from "../data/index.js";

/**
 * Checks whether a normalized query contains any of the supplied keywords.
 * @param {string} query
 * @param {string[]} terms
 */
function matchesAny(query, terms) {
  return terms.some((term) => query.includes(term));
}

/**
 * Generates a concise grounded answer strictly from verified portfolio data.
 * @param {string} raw
 * @returns {string}
 */
export function generatePortfolioAnswer(raw) {
  const q = String(raw ?? "").trim().toLowerCase();
  if (!q) {
    return "Ask me about Tushar's projects, research papers, skills, education, LeetCode stats, or contact details.";
  }

  if (matchesAny(q, ["malintent", "firewall", "deberta", "owasp"])) {
    const p = PROJECTS[0];
    const metrics = p.metrics.map((m) => `${m.value} ${m.label}`).join(", ");
    return `${p.title} is Tushar's five-stage LLM security firewall (${metrics}). It combines a regex engine, fine-tuned DeBERTa PromptGuard-86M, and FAISS semantic search across a 328,264-sample corpus. Live at ${p.liveUrl} and source on GitHub: ${p.githubUrl}`;
  }

  if (matchesAny(q, ["project", "built", "app", "parksphere", "athithi", "rag"])) {
    return `Featured projects:\n${PROJECTS.map((p) => `• ${p.title} — ${p.subtitle}${p.liveUrl ? ` (${p.liveUrl})` : ""}`).join("\n")}`;
  }

  if (matchesAny(q, ["research", "paper", "publication", "journal", "aero", "bitcoin", "cmapss"])) {
    return `Research & Publications:\n${RESEARCH.map((r) => `• ${r.title} (${r.status}, ${r.date})`).join("\n")}`;
  }

  if (matchesAny(q, ["skill", "stack", "tech", "language", "framework", "tool"])) {
    return SKILLS.map((g) => `${g.category}: ${g.items.map((i) => i.name).join(", ")}`).join("\n");
  }

  if (matchesAny(q, ["edu", "college", "amity", "cgpa", "scholarship", "school"])) {
    const edu = PROFILE.education[0];
    return `${edu.institution} — ${edu.degree} (${edu.period}). ${edu.grade}. ${edu.honors}.`;
  }

  if (matchesAny(q, ["leetcode", "dsa", "cp", "problem", "streak"])) {
    return "LeetCode (@tusharr_mishra): 156 solved in Java & C++ (55 Easy, 73 Medium, 28 Hard), 195 submissions in the past year, 54-day max streak, and 50 Days Badge 2026.";
  }

  if (matchesAny(q, ["exp", "intern", "yss", "work"])) {
    const e = EXPERIENCE[0];
    return `${e.role} at ${e.organization} (${e.period}, ${e.location}). ${e.points[0]}`;
  }

  if (matchesAny(q, ["cert", "nvidia", "cisco", "license"])) {
    return CERTIFICATIONS.map((c) => `• ${c.title} — ${c.issuer}`).join("\n");
  }

  if (matchesAny(q, ["lead", "club", "role", "avp"])) {
    return LEADERSHIP.slice(0, 3).map((l) => `• ${l.title}, ${l.org} (${l.period})`).join("\n");
  }

  if (matchesAny(q, ["contact", "email", "hire", "github", "linkedin", "location", "delhi"])) {
    return `Email: ${PROFILE.email}\nLocation: ${PROFILE.location}\nGitHub: ${PROFILE.links.githubProfile}\nLinkedIn: ${PROFILE.links.linkedin}\nLeetCode: ${PROFILE.links.leetcode}`;
  }

  return "I can answer questions about Tushar's projects (MalIntent, AthithiBandhu, ParkSphere, Offline Multimodal RAG), research papers, skills, education, LeetCode stats, experience, and contact links. Try a quick prompt below.";
}
