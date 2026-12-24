# Tushar Mishra — Portfolio

Personal software engineering and AI/ML research portfolio built with **React** and **Vite**. Designed for clarity, fast load performance, responsive layouts, and clean separation of concerns.

## Highlights

- **Modular React Architecture** — Separated into `config`, `data`, `services`, `hooks`, `utils`, `layout`, `sections`, `common`, and `visuals`.
- **Interactive Project Showcase** — Domain filters, custom SVG architecture diagrams, live deployment links, and repository integration.
- **Research & Publications** — Dedicated showcase for papers, manuscripts, ongoing journal work, and technical studies.
- **Live GitHub Integration** — Validates GitHub REST API responses with timeout handling, rate-limit detection, and graceful fallback snapshots.
- **Portfolio Assistant & Resume Preview** — Client-side Q&A assistant backed by local data and a print-ready resume view (no phone number exposed).
- **Optional MCP Server** — Standalone stdio JSON-RPC 2.0 server (`mcp/portfolio-mcp-server.js`) exposing structured portfolio data from `src/data/`.

## Tech Stack

- **Frontend:** React 18, Vite 6, JavaScript (ES Modules), CSS3
- **Icons & Visuals:** Lucide React, Simple Icons, custom SVG diagrams, HTML5 Canvas
- **Tooling:** Node.js, Git, Model Context Protocol (MCP)

## Project Structure

```text
tusharr-mishra-portfolio/
├── public/
│   └── images/
│       ├── profile-primary.jpg
│       └── profile-secondary.jpg
├── mcp/
│   └── portfolio-mcp-server.js
├── src/
│   ├── config/site.js              # Navigation, categories, and site config
│   ├── data/                       # Single source of truth for all content
│   │   ├── index.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── research.js
│   │   └── skills.js
│   ├── services/github.js          # Validated GitHub REST API client
│   ├── hooks/                      # useReveal, useScrollSpy, useGitHubActivity
│   ├── utils/                      # chatbot.js, contact.js
│   ├── components/
│   │   ├── common/                 # BrandIcons, SectionHeader, TiltCard
│   │   ├── layout/                 # Navbar, Footer
│   │   ├── sections/               # Hero, About, Education, Research, Projects, Experience, Skills, Leadership, Contact
│   │   ├── visuals/                # AmbientCanvas, FocusCube3D, MalIntentTelemetry, ProjectVisual
│   │   ├── ArchitectureDiagram.jsx
│   │   ├── GitHubActivity.jsx
│   │   ├── PortfolioChatbot.jsx
│   │   ├── ProjectModal.jsx
│   │   └── ResumeModal.jsx
│   ├── styles/index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run mcp` | Run the portfolio MCP stdio server |

## Deployment

Run `npm run build` and deploy the `dist/` directory to **Vercel**, **Netlify**, or **GitHub Pages**.

## Contact

- **Email:** tusharmishra0710@gmail.com
- **GitHub:** https://github.com/tusharr-mishra
- **LinkedIn:** https://www.linkedin.com/in/tusharr-mishra/
- **LeetCode:** https://leetcode.com/u/tusharr_mishra/
