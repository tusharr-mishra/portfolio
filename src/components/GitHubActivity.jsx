import { ArrowUpRight, Star, GitFork, ExternalLink } from "lucide-react";
import { GitHubIcon } from "./common/BrandIcons.jsx";
import { PROFILE } from "../data/profile.js";
import { useGitHubActivity } from "../hooks/useGitHubActivity.js";

const STATUS_CAPTION = {
  loading: "Synchronizing live repository feed from GitHub…",
  live: "Live repository feed synchronized from the GitHub REST API.",
  rate_limited: "Showing verified snapshot (GitHub API rate limit reached).",
  fallback: "Top public repositories verified from github.com/tusharr-mishra.",
};

export default function GitHubActivity() {
  const { status, repos, stats } = useGitHubActivity(PROFILE.githubUsername);

  return (
    <div className="github-panel">
      <div className="github-panel-head">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-num">OPEN SOURCE</span>@{PROFILE.githubUsername.toUpperCase()}
          </p>
          <h2 className="section-title">GitHub Repositories</h2>
          <p className="github-caption">{STATUS_CAPTION[status]}</p>
        </div>

        <div className="github-head-right">
          <span className="meta-pill">{stats.publicRepos} Public Repos</span>
          <span className="meta-pill">{stats.followers} Followers</span>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm"
          >
            <GitHubIcon size={15} />
            Explore All
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="repo-grid">
        {repos.map((repo) => (
          <div key={repo.name} className="repo-card">
            <div>
              <div className="repo-card-top">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="repo-name"
                >
                  {repo.name}
                </a>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${repo.name} on GitHub`}
                  className="repo-arrow"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <p className="repo-desc">
                {repo.description || "Engineering repository and source implementation."}
              </p>
            </div>

            <div className="repo-meta-row">
              <div className="repo-meta">
                {repo.language && <span className="repo-lang">{repo.language}</span>}
                {typeof repo.stargazers_count === "number" && (
                  <span className="repo-stat">
                    <Star size={13} /> {repo.stargazers_count}
                  </span>
                )}
                {typeof repo.forks_count === "number" && repo.forks_count > 0 && (
                  <span className="repo-stat">
                    <GitFork size={13} /> {repo.forks_count}
                  </span>
                )}
              </div>
              {repo.homepage && (
                <a
                  href={repo.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="repo-live-link"
                >
                  <ExternalLink size={12} /> Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
