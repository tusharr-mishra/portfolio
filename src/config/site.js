/**
 * Centralized, environment-validated site configuration.
 * All Vite env reads happen here so no secret or unvalidated env value
 * leaks into UI components.
 */

const rawTimeout =
  typeof import.meta !== "undefined" && import.meta.env?.VITE_GITHUB_TIMEOUT_MS
    ? Number(import.meta.env.VITE_GITHUB_TIMEOUT_MS)
    : 6000;

export const SITE_CONFIG = Object.freeze({
  brandLabel: "Portfolio",
  githubUsername:
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_GITHUB_USERNAME) ||
    "tusharr-mishra",
  githubTimeoutMs: Number.isFinite(rawTimeout) && rawTimeout >= 1000 ? rawTimeout : 6000,
  githubRepoLimit: 6,
  githubFetchPageSize: 12,
});

export const NAV_ITEMS = Object.freeze([
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "leadership", label: "Leadership" },
  { id: "contact", label: "Contact" },
]);

export const PROJECT_CATEGORIES = Object.freeze(["All", "AI Security", "Full-Stack"]);

export const HERO_PHOTOS = Object.freeze([
  "/images/profile-primary.jpg",
  "/images/profile-secondary.jpg",
]);

export const CHATBOT_QUICK_PROMPTS = Object.freeze([
  "MalIntent",
  "Projects",
  "Research",
  "Skills",
  "Education",
  "LeetCode",
  "Contact",
]);
