export const PROJECTS = [
  {
    id: "malintent",
    index: "01",
    title: "MalIntent",
    subtitle: "Five-Stage Enterprise LLM Security Firewall",
    category: "AI Security",
    date: "Jul 2026",
    featured: true,
    stars: 3,
    status: "Deployed · Research Paper",
    summary:
      "Middleware security firewall safeguarding generative AI applications against prompt injections, jailbreaks, and data exfiltration via a three-layer detection engine and dynamic PII masking.",
    motivation:
      "Conventional Web Application Firewalls inspect syntactic signatures and miss semantic prompt injections targeting LLMs. MalIntent enforces layered defense-in-depth mapped to the OWASP Top 10 for LLM Applications within a strict latency budget.",
    highlights: [
      "Achieved 99.94% internal test accuracy and 1.0000 ROC-AUC with sub-100 ms enforcement decisions by architecting a five-stage firewall (input detection, context awareness, permission enforcement, secure execution, output validation) trained on a curated 328,264-sample multi-source corpus.",
      "Validated out-of-distribution generalization across three independent adversarial benchmarks by combining a deterministic regex engine, a fine-tuned DeBERTa PromptGuard-86M classifier, and FAISS semantic similarity search—isolating each layer's contribution via an ablation study.",
      "Delivered end-to-end protection across ChatGPT, Claude, Gemini, and Groq by shipping a FastAPI backend, React admin dashboard, Python SDK, and Chrome extension."
    ],
    metrics: [
      { label: "Corpus Size", value: "328,264" },
      { label: "Test Accuracy", value: "99.94%" },
      { label: "ROC-AUC", value: "1.0000" },
      { label: "Latency Budget", value: "< 100 ms" },
    ],
    workflow: [
      "Input Detection",
      "Context Awareness",
      "Permission Guard",
      "Secure Execution",
      "Output Validation",
    ],
    stack: ["Python", "FastAPI", "PyTorch", "DeBERTa", "FAISS", "React", "Tailwind CSS", "Chrome Extension"],
    githubUrl: "https://github.com/tusharr-mishra/malintent-llm-firewall",
    liveUrl: "https://malintent-firewall.vercel.app/",
    diagramType: "malintent",
  },
  {
    id: "offline-rag-safety",
    index: "02",
    title: "Offline Multimodal RAG & Tourist Safety Platform",
    subtitle: "Edge Document Intelligence & Tamper-Evident Incident Ledger",
    category: "AI Security",
    date: "2025",
    featured: false,
    stars: 36,
    status: "36 GitHub Stars · Open Source",
    summary:
      "Dual-architecture engineering suite combining an offline multimodal Retrieval-Augmented Generation pipeline with a blockchain-backed tourist safety verification platform.",
    motivation:
      "Designed for low-connectivity field environments where local document reasoning must operate without constant cloud access and incident records require cryptographic tamper resistance.",
    highlights: [
      "Enabled privacy-preserving document querying in disconnected environments by building a multimodal Retrieval-Augmented Generation (RAG) pipeline operating entirely on local vector indices.",
      "Strengthened traveler incident integrity and earned 36 GitHub stars by designing a blockchain-enabled safety platform with verifiable record logging."
    ],
    metrics: [
      { label: "GitHub Stars", value: "36" },
      { label: "Retrieval Mode", value: "Offline RAG" },
      { label: "Integrity", value: "Blockchain" },
      { label: "Scope", value: "Multimodal" },
    ],
    workflow: [
      "Local Ingest",
      "Vector Indexing",
      "Offline RAG",
      "Safety Ledger",
      "Response UI",
    ],
    stack: ["Python", "RAG", "Sentence-Transformers", "Blockchain", "Full-Stack"],
    githubUrl: "https://github.com/tusharr-mishra/SIH-2025",
    liveUrl: null,
    diagramType: "sih",
  },
  {
    id: "athithibandhu",
    index: "03",
    title: "AthithiBandhu",
    subtitle: "Full-Stack Property Booking Platform",
    category: "Full-Stack",
    date: "Sep 2026",
    featured: false,
    stars: 1,
    status: "Deployed · Full-Stack",
    summary:
      "Hospitality marketplace supporting geospatial map-based property discovery, listing lifecycle CRUD, region-aware dynamic pricing, multi-currency display, and conflict-free guest bookings.",
    motivation:
      "Concurrent reservation attempts on high-demand listings introduce race conditions and double-bookings. AthithiBandhu enforces transactional correctness alongside clean role separation.",
    highlights: [
      "Eliminated double-booking race conditions under concurrent reservation requests by implementing optimistic concurrency control during MongoDB checkout commits.",
      "Secured host and guest operations with strict privilege boundaries by building JWT authentication, role-based access control (RBAC), and complete property CRUD APIs.",
      "Improved international usability by integrating interactive map search, region-aware dynamic pricing, and multi-currency conversion."
    ],
    metrics: [
      { label: "Concurrency", value: "Optimistic" },
      { label: "Auth Model", value: "JWT + RBAC" },
      { label: "Pricing", value: "Dynamic" },
      { label: "Status", value: "Deployed" },
    ],
    workflow: [
      "Map Discovery",
      "JWT / RBAC Auth",
      "Dynamic Pricing",
      "Optimistic Lock",
      "Booking Commit",
    ],
    stack: ["Node.js", "Express.js", "MongoDB Atlas", "React", "Cloudinary", "JWT"],
    githubUrl: "https://github.com/tusharr-mishra/AthithiBandhu",
    liveUrl: "https://athithibandhu.onrender.com",
    diagramType: "athithibandhu",
  },
  {
    id: "parksphere",
    index: "04",
    title: "ParkSphere",
    subtitle: "Smart Parking & Reservation Platform",
    category: "Full-Stack",
    date: "Oct 2026",
    featured: false,
    stars: 1,
    status: "Deployed · MERN Stack",
    summary:
      "Real-time bay availability, parking discovery, and reservation platform with dedicated role-based portals for customers, operators, and system administrators.",
    motivation:
      "Urban parking platforms fail when stale availability counts collide with simultaneous bookings. ParkSphere unifies live slot state, deterministic conflict resolution, and automated billing.",
    highlights: [
      "Prevented double-booking and billing drift across parallel requests by engineering concurrency-safe reservation workflows with deterministic conflict resolution and automated invoicing.",
      "Streamlined end-to-end facility operations across three user personas by delivering segregated role-based dashboards for customers, parking operators, and administrators."
    ],
    metrics: [
      { label: "Portals", value: "3 Roles" },
      { label: "Booking", value: "Conflict-Free" },
      { label: "Billing", value: "Automated" },
      { label: "Status", value: "Deployed" },
    ],
    workflow: [
      "Facility Search",
      "Bay Lock Check",
      "Conflict Resolve",
      "Auto Billing",
      "Role Dashboard",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
    githubUrl: "https://github.com/tusharr-mishra/ParkSphere",
    liveUrl: "https://parksphere.onrender.com/parking",
    diagramType: "parksphere",
  },
];
