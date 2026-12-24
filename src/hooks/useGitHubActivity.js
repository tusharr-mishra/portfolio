import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../config/site.js";
import { FALLBACK_REPOS } from "../data/skills.js";
import { fetchGitHubSnapshot } from "../services/github.js";

/**
 * Fetches live GitHub stats and repositories with explicit state tracking:
 * "loading" | "live" | "rate_limited" | "fallback".
 */
export function useGitHubActivity(username = SITE_CONFIG.githubUsername) {
  const [state, setState] = useState({
    status: "loading",
    repos: FALLBACK_REPOS,
    stats: { publicRepos: 16, followers: 9 },
    errorMessage: "",
  });

  useEffect(() => {
    const controller = new AbortController();

    fetchGitHubSnapshot(username, controller.signal)
      .then(({ stats, repos }) => {
        if (controller.signal.aborted) return;
        setState({
          status: repos.length > 0 ? "live" : "fallback",
          repos: repos.length > 0 ? repos : FALLBACK_REPOS,
          stats,
          errorMessage: "",
        });
      })
      .catch((err) => {
        if (controller.signal.aborted || err?.name === "AbortError") return;
        const isRateLimited = err?.code === "RATE_LIMITED";
        setState((prev) => ({
          ...prev,
          status: isRateLimited ? "rate_limited" : "fallback",
          errorMessage:
            err instanceof Error ? err.message : "Unable to reach GitHub API.",
        }));
      });

    return () => controller.abort();
  }, [username]);

  return state;
}
