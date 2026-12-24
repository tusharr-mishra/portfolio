<div align="center">

# Tushar Mishra — Personal Portfolio

**Software Developer · AI/ML & Cloud Security Researcher**

*Obsidian & Purple interactive portfolio engineered with React 18, Vite 6, custom 3D CSS/Canvas visuals, live GitHub REST API integration, and a standalone MCP server.*

<br/>

[![Live Demo](https://img.shields.io/badge/Live_Demo-Deploy_on_Vercel_(Add_URL)-7C3AED?style=for-the-badge&logo=vercel&logoColor=white)](https://YOUR-VERCEL-URL.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/tusharr-mishra/portfolio)
[![React](https://img.shields.io/badge/React-18.3-6D28D9?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.0-A855F7?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![MCP](https://img.shields.io/badge/MCP-JSON--RPC_2.0-4C1D95?style=for-the-badge)](./mcp/portfolio-mcp-server.js)

</div>

<br/>

<div align="center">

| Specification | Details |
| :--- | :--- |
| **Live Production URL** | `https://YOUR-VERCEL-URL.vercel.app` *(replace after deploying on Vercel)* |
| **Source Repository** | `https://github.com/tusharr-mishra/portfolio` |
| **Frontend Stack** | React 18, Vite 6, JavaScript (ES Modules), Vanilla CSS3 |
| **Design System** | Obsidian Black (`#050506`) & Purple (`#7C3AED` / `#A855F7`) · Times New Roman Serif |
| **Diagram Palette** | Semantic Red / Amber / Green preserved inside project telemetry & architecture visuals |
| **Resume Delivery** | Native PDF viewer & direct download served from `/resume.pdf` |
| **Data Integration** | Live GitHub REST API with timeout, rate-limit handling & verified snapshot fallback |
| **AI Tooling** | Client-side Q&A assistant + optional stdio MCP server (`npm run mcp`) |

</div>

---

## Table of Contents

1. [Overview](#overview)
2. [Key Features](#key-features)
3. [System Architecture](#system-architecture)
4. [Portfolio Sections](#portfolio-sections)
5. [Project Structure](#project-structure)
6. [Getting Started](#getting-started)
7. [Environment Variables](#environment-variables)
8. [Available Scripts](#available-scripts)
9. [Optional MCP Server](#optional-mcp-server)
10. [Deployment (Vercel / Netlify)](#deployment-vercel--netlify)
11. [Contact](#contact)

---

## Overview

This repository powers my personal engineering and research portfolio. It is designed around a **single source of truth** (`src/data/`): every section of the React application, the client-side portfolio assistant, and the optional Model Context Protocol (MCP) server all read from the exact same verified data modules.

No heavy UI frameworks or backend servers are required — the site compiles to a lean static bundle (`dist/`) ready for instant global deployment on **Vercel** or **Netlify**.

---

## Key Features

- **Obsidian & Purple 3D Visual Language** — Interactive cursor-tracking ambient particle canvas (`AmbientCanvas`), 3D gyroscopic engineering domain cube (`FocusCube3D`), and perspective-tilting cards with purple glare (`TiltCard`).
- **Clear Semantic Project Visuals** — Preserves red, amber/yellow, and green status colors inside **MalIntent Telemetry** bars, **AthithiBandhu** optimistic concurrency flow, and **ParkSphere** real-time bay occupancy matrix for immediate readability.
- **Interactive Case-Study Modal** — Clicking any project opens a detailed breakdown with metrics, motivation, custom SVG architecture diagrams, execution pipeline, tech stack, live links, and repository links.
- **Official PDF Resume Viewer** — Serves your original `public/resume.pdf` directly inside an accessible modal with **Open PDF** and **Download PDF** actions.
- **Live GitHub Activity Feed** — Fetches profile stats and non-fork repositories via the GitHub REST API, validates fields at the boundary, ranks repos by relevance, handles rate limits (`403`/`429`) and timeouts cleanly, and falls back to verified snapshot data.
- **Built-in Portfolio Assistant** — Deterministic client-side Q&A widget with quick prompts grounded strictly in local portfolio data (no external API keys required).
- **Accessible & Privacy-Conscious** — Keyboard Escape handling and scroll locking for modals, `prefers-reduced-motion` support on the canvas, sanitized `mailto:` contact URLs, and no phone number exposed in code.
- **Standalone MCP Server** — Includes a zero-dependency Node.js stdio JSON-RPC 2.0 server (`mcp/portfolio-mcp-server.js`) so MCP-compatible AI clients can query profile, project, research, and skill records directly.

---

## System Architecture

```mermaid
flowchart LR
  subgraph Data["Single Source of Truth"]
    D["src/data/*\n(profile, projects, research, skills)"]
    CFG["src/config/site.js"]
    PDF["public/resume.pdf"]
  end

  subgraph App["React 18 + Vite 6 Frontend"]
    UI["Sections & 3D Visuals"]
    MOD["ProjectModal & ResumeModal"]
    BOT["PortfolioChatbot\n(src/utils/chatbot.js)"]
    GH["GitHubActivity\n(src/services/github.js)"]
  end

  subgraph External["External & Tooling"]
    API["GitHub REST API"]
    MCP["mcp/portfolio-mcp-server.js\n(stdio JSON-RPC 2.0)"]
  end

  D --> UI
  D --> BOT
  D --> MCP
  CFG --> UI
  CFG --> GH
  PDF --> MOD
  GH <--> API
```

---

## Portfolio Sections

| # | Section | Highlights |
| :--- | :--- | :--- |
| `—` | **Hero** | Headline, portrait switcher (`profile-primary.jpg` / `profile-secondary.jpg`), resume trigger, and headline metrics |
| `01` | **About** | Engineering narrative, spoken languages, and interactive **3D Gyroscopic Focus Cube** |
| `02` | **Education** | Amity University & Little Flower School credentials, honors, and categorized CS coursework |
| `03` | **Research & Publications** | 5 research works covering LLM security, Bitcoin multi-task forecasting, aviation acoustics, NASA CMAPSS, and flight delay DNNs |
| `04` | **Engineering Projects** | Category filter, featured **MalIntent** telemetry panel, semantic architecture visuals, and modal case studies |
| `05` | **Experience** | AI & Full Stack Development internship impact and stack |
| `06` | **Technical Skills** | Categorized icons across Languages, Web & Backend, ML/AI, Databases, and Tools/Cloud |
| `07` | **Leadership & Credentials** | Student leadership roles, LeetCode breakdown, NVIDIA DLI, and Cisco certifications |
| `—` | **GitHub Repositories** | Live-synchronized repository grid with stars, forks, language badges, and deployment links |
| `08` | **Contact** | Copyable email, social profiles, and validated `mailto:` inquiry form |

---

## Project Structure

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── profile-primary.jpg
│   │   └── profile-secondary.jpg
│   ├── favicon.svg
│   └── resume.pdf                  # Official downloadable PDF resume
├── mcp/
│   └── portfolio-mcp-server.js     # Optional stdio MCP server (JSON-RPC 2.0)
├── src/
│   ├── config/
│   │   └── site.js                 # Centralized env validation, nav & categories
│   ├── data/                       # Single source of truth for all content
│   │   ├── index.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── research.js
│   │   └── skills.js
│   ├── services/
│   │   └── github.js               # Validated GitHub REST API client
│   ├── hooks/
│   │   ├── useGitHubActivity.js    # loading / live / rate_limited / fallback states
│   │   ├── useReveal.js            # One-shot IntersectionObserver scroll reveals
│   │   └── useScrollSpy.js         # Scroll progress bar & active nav tracking
│   ├── utils/
│   │   ├── chatbot.js              # Pure intent-matching assistant engine
│   │   └── contact.js              # Input validation & safe mailto builder
│   ├── components/
│   │   ├── common/                 # BrandIcons, SectionHeader, TiltCard
│   │   ├── layout/                 # Navbar, Footer
│   │   ├── sections/               # Hero, About, Education, Research, Projects, Experience, Skills, Leadership, Contact
│   │   ├── visuals/                # AmbientCanvas, FocusCube3D, MalIntentTelemetry, ProjectVisual
│   │   ├── ArchitectureDiagram.jsx # Custom SVG pipeline diagrams
│   │   ├── GitHubActivity.jsx
│   │   ├── PortfolioChatbot.jsx
│   │   ├── ProjectModal.jsx
│   │   └── ResumeModal.jsx         # Embedded PDF viewer & download actions
│   ├── styles/
│   │   └── index.css               # Obsidian & Purple theme + print/responsive styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/tusharr-mishra/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## Environment Variables

All environment variables are optional and validated in [`src/config/site.js`](./src/config/site.js).

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_GITHUB_USERNAME` | `tusharr-mishra` | GitHub username queried for the live repository feed |
| `VITE_GITHUB_TIMEOUT_MS` | `6000` | Request timeout in milliseconds (minimum `1000`) |

---

## Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server with HMR |
| `npm run build` | Compile the production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run mcp` | Launch the standalone portfolio MCP stdio server |

---

## Optional MCP Server

[`mcp/portfolio-mcp-server.js`](./mcp/portfolio-mcp-server.js) exposes five read-only tools over stdio using JSON-RPC 2.0:

- `get_profile` — Academic profile, bio, metrics, and public links
- `list_projects` — Engineering projects with optional `category` filter
- `get_project_details` — Full architectural details for a single project by `id`
- `list_research` — Research papers, manuscripts, and technical studies
- `list_skills` — Skills, experience, leadership roles, and certifications

Run it directly with:

```bash
npm run mcp
```

---

## Deployment (Vercel / Netlify)

| Setting | Vercel | Netlify |
| :--- | :--- | :--- |
| **Framework Preset** | `Vite` | Auto / None |
| **Build Command** | `npm run build` | `npm run build` |
| **Output / Publish Directory** | `dist` | `dist` |

1. Import `tusharr-mishra/portfolio` into **Vercel** or **Netlify**.
2. Deploy with the settings above — no extra config file is required.
3. Replace the `https://YOUR-VERCEL-URL.vercel.app` placeholder at the top of this README with your live URL.

Every subsequent `git push` to `main` automatically triggers a fresh production deployment.

---

## Contact

<div align="center">

[![Email](https://img.shields.io/badge/Email-tusharmishra0710@gmail.com-7C3AED?style=for-the-badge&logo=gmail&logoColor=white)](mailto:tusharmishra0710@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-tusharr--mishra-6D28D9?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/tusharr-mishra/)
[![GitHub](https://img.shields.io/badge/GitHub-tusharr--mishra-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/tusharr-mishra)
[![LeetCode](https://img.shields.io/badge/LeetCode-tusharr__mishra-A855F7?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/tusharr_mishra/)

</div>
