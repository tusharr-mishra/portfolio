export const SKILLS = [
  {
    category: "Languages",
    description: "Core programming and query languages.",
    items: [
      { name: "C", slug: "c", showLabel: false },
      { name: "C++", slug: "cplusplus", showLabel: false },
      { name: "Java", slug: "openjdk", showLabel: true },
      { name: "Python", slug: "python", showLabel: false },
      { name: "JavaScript", slug: "javascript", showLabel: false },
      { name: "SQL", slug: "mysql", showLabel: true },
    ],
  },
  {
    category: "Web & Backend Engineering",
    description: "APIs, templating, authentication, and responsive frameworks.",
    items: [
      { name: "React", slug: "react", showLabel: false },
      { name: "Node.js", slug: "nodedotjs", showLabel: false },
      { name: "Express.js", slug: "express", showLabel: true, invert: true },
      { name: "FastAPI", slug: "fastapi", showLabel: true },
      { name: "Bootstrap", slug: "bootstrap", showLabel: false },
      { name: "Tailwind CSS", slug: "tailwindcss", showLabel: false },
      { name: "EJS", slug: "ejs", showLabel: true },
      { name: "Vite", slug: "vite", showLabel: false },
      { name: "REST APIs", slug: "postman", showLabel: true },
      { name: "JWT / OAuth", slug: "jsonwebtokens", showLabel: true, invert: true },
    ],
  },
  {
    category: "ML / AI & Deep Learning",
    description: "Transformers, LLM pipelines, vector retrieval, and interpretability.",
    items: [
      { name: "PyTorch", slug: "pytorch", showLabel: false },
      { name: "TensorFlow", slug: "tensorflow", showLabel: false },
      { name: "Keras", slug: "keras", showLabel: false },
      { name: "Scikit-Learn", slug: "scikitlearn", showLabel: false },
      { name: "NumPy", slug: "numpy", showLabel: false },
      { name: "Pandas", slug: "pandas", showLabel: true, invert: true },
      { name: "Jupyter", slug: "jupyter", showLabel: false },
      { name: "Google Colab", slug: "googlecolab", showLabel: true },
      { name: "LLMs", slug: "huggingface", showLabel: true },
      { name: "LLM Fine-Tuning", slug: "openai", showLabel: true, invert: true },
      { name: "FAISS", slug: "meta", showLabel: true },
      { name: "Sentence-Transformers", slug: "huggingface", showLabel: true },
      { name: "SHAP", slug: "plotly", showLabel: true },
    ],
  },
  {
    category: "Databases",
    description: "Relational and document storage engines.",
    items: [
      { name: "MongoDB", slug: "mongodb", showLabel: false },
      { name: "PostgreSQL", slug: "postgresql", showLabel: false },
    ],
  },
  {
    category: "Tools, Platforms & Cloud",
    description: "Development environments, version control, containers, and deployment.",
    items: [
      { name: "Git", slug: "git", showLabel: false },
      { name: "GitHub", slug: "github", showLabel: true, invert: true },
      { name: "VS Code", slug: "visualstudiocode", showLabel: true },
      { name: "Docker", slug: "docker", showLabel: false },
      { name: "Linux", slug: "linux", showLabel: false, invert: true },
      { name: "Google Cloud Run", slug: "googlecloud", showLabel: true },
      { name: "Vercel", slug: "vercel", showLabel: true, invert: true },
      { name: "Render", slug: "render", showLabel: true, invert: true },
      { name: "Postman", slug: "postman", showLabel: false },
    ],
  },
];

export const LEADERSHIP = [
  {
    title: "Assistant Vice President",
    org: "Cloud & Cyber Security Club, ASET — Amity University, Noida",
    period: "Jul 2025 – Present",
    detail:
      "Plans and executes technical workshops, cybersecurity awareness sessions, and club initiatives in coordination with the executive leadership team.",
  },
  {
    title: "Technical Team Lead",
    org: "Department of Artificial Intelligence, ASET — Amity University, Noida",
    period: "Dec 2024 – Present",
    detail:
      "Coordinates AI-focused technical activities, leading hands-on workshops and knowledge-sharing sessions in machine learning, deep learning, and generative AI.",
  },
  {
    title: "Competitive Programming & Algorithmic Problem Solving",
    org: "Amity Competitive Programming Club · LeetCode (@tusharr_mishra)",
    period: "156 Solved · 50 Days Badge 2026",
    detail:
      "Solved 156 LeetCode problems in Java and C++ with 195 submissions in the past year, 54 active days, and a 54-day all-time max streak.",
    breakdown: [
      { label: "Easy", count: 55 },
      { label: "Medium", count: 73 },
      { label: "Hard", count: 28 },
      { label: "Max Streak", count: "54d" },
    ],
  },
  {
    title: "Class Representative (CR)",
    org: "B.Tech CSE — Batch 2024–2028",
    period: "2024 – Present",
    detail:
      "Represents the cohort in faculty coordination, scheduling, and academic event organization.",
  },
  {
    title: "General Captain (Head Boy)",
    org: "Student Council — Little Flower School, Gorakhpur",
    period: "School Tenure",
    detail:
      "Led school-wide cultural programs, festivals, and official institutional functions with end-to-end planning and execution.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA Deep Learning Institute (DLI)",
    credential: "Credential ID: 1t0OYs3ITkGJkXM3sgBKrQ",
  },
  {
    title: "Introduction to Computer Networks",
    issuer: "Cisco Networking Academy",
    credential: "Networking Protocols, Routing & Architecture",
  },
];

export const FALLBACK_REPOS = [
  {
    name: "offline-multimodal-rag-safety",
    description: "Offline multimodal RAG system and blockchain-enabled tourist safety platform.",
    language: "Python",
    stargazers_count: 36,
    html_url: "https://github.com/tusharr-mishra/SIH-2025",
  },
  {
    name: "malintent-llm-firewall",
    description: "Enterprise LLM security firewall with a 3-layer detection engine (Regex, DeBERTa, FAISS) and dynamic PII masking.",
    language: "Python",
    stargazers_count: 3,
    html_url: "https://github.com/tusharr-mishra/malintent-llm-firewall",
    homepage: "https://malintent-firewall.vercel.app/",
  },
  {
    name: "AthithiBandhu",
    description: "Full-stack hospitality platform with map discovery, JWT/RBAC auth, and optimistic concurrency booking.",
    language: "JavaScript",
    stargazers_count: 1,
    html_url: "https://github.com/tusharr-mishra/AthithiBandhu",
    homepage: "https://athithibandhu.onrender.com",
  },
  {
    name: "ParkSphere",
    description: "MERN smart parking platform with real-time availability, role-based dashboards, and conflict-safe reservations.",
    language: "JavaScript",
    stargazers_count: 1,
    html_url: "https://github.com/tusharr-mishra/ParkSphere",
    homepage: "https://parksphere.onrender.com/parking",
  },
  {
    name: "AeroAcoustix-InnovAero-2026",
    description: "Acoustic design and noise mitigation for next-generation VIP aircraft cabins — ongoing journal work.",
    language: "Research",
    stargazers_count: 1,
    html_url: "https://github.com/tusharr-mishra/AeroAcoustix-InnovAero-2026",
  },
  {
    name: "flight-delay-prediction-dnn",
    description: "Attention-based deep neural network predicting commercial flight delays from aviation scheduling data.",
    language: "Python",
    stargazers_count: 1,
    html_url: "https://github.com/tusharr-mishra/flight-delay-prediction-dnn",
  },
];
