# Tushar Mishra — Portfolio

Personal portfolio showcasing my engineering projects, research work, experience, technical skills, and resume across Software Engineering, AI/ML, and Cloud Security.

**[Explore the Portfolio →](https://YOUR-VERCEL-URL.vercel.app)**

## About

I'm **Tushar Mishra**, a Computer Science undergraduate focused on building secure AI systems, applied machine learning pipelines, and reliable full-stack applications.

- **Education**: B.Tech in Computer Science & Engineering, Amity University, Noida (2024–2028) · CGPA: 9.6 / 10.0 (Merit Scholarship, 6 consecutive semesters)
- **Experience**: AI & Full Stack Development Intern, YSS Foundation (Jun 2026 – Jul 2026)
- **Leadership**: Assistant Vice President, Cloud & Cyber Security Club · Technical Team Lead, Department of Artificial Intelligence
- **Focus Areas**: LLM Security, Applied Machine Learning, Predictive Maintenance, Concurrency-Safe Full-Stack Systems, and Cloud Engineering

## Repository Overview

Built with React and Vite, structured around a single data source (`src/data/`) and deployed as a static bundle on Vercel.

### Key Features
- **Responsive Layout**: Adapts cleanly across desktop, tablet, and mobile viewports.
- **Portfolio Sections**: About, Education, Research & Publications, Projects, Experience, Skills, Leadership & Certifications, GitHub Activity, and Contact.
- **Interactive Views**: Category-filtered projects, case-study modals with custom architecture visuals, 3D accent components, and a client-side Q&A assistant.
- **Resume**: Original PDF resume served from `public/resume.pdf` with inline preview and direct download.

### Tech Stack

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## Directory Structure

```text
portfolio/
├── public/
│   ├── images/              # Profile photographs
│   ├── favicon.svg
│   └── resume.pdf           # Official downloadable resume
├── src/
│   ├── config/              # Site config, nav items, and env validation
│   ├── data/                # Profile, projects, research, and skills data
│   ├── services/            # GitHub REST API client
│   ├── hooks/               # Scroll reveal, scroll spy, GitHub activity
│   ├── utils/               # Assistant engine and contact validation
│   ├── components/
│   │   ├── common/          # Shared UI primitives and TiltCard
│   │   ├── layout/          # Navbar and Footer
│   │   ├── sections/        # Page sections
│   │   ├── visuals/         # Ambient canvas, 3D cube, telemetry & project visuals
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

## Setup and Local Development

```bash
git clone https://github.com/tusharr-mishra/portfolio.git
cd portfolio
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deployment

Configured for **Vercel** with framework preset **Vite**, build command `npm run build`, and output directory `dist`. Pushing to `main` triggers automatic redeployment.

## Contact

- **Email**: [tusharmishra0710@gmail.com](mailto:tusharmishra0710@gmail.com)
