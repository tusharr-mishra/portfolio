export const RESEARCH = [
  {
    index: "R1",
    title: "MalIntent: Layered Defense-in-Depth for LLM Applications",
    status: "Research Paper",
    date: "Jul 2026",
    venue: "Technical Paper · Mapped to OWASP Top 10 for LLM Applications",
    abstract:
      "Presents MalIntent as a middleware LLM firewall uniting deterministic rules, a fine-tuned DeBERTa PromptGuard-86M classifier, and FAISS semantic similarity search, alongside a literature review of prompt-injection taxonomy, WAF precedent, and secure tool-use governance.",
    findings: [
      "Attained 99.94% internal test accuracy and 1.0000 ROC-AUC at sub-100 ms decision latency by curating and training on a 328,264-sample multi-source corpus.",
      "Verified robustness against unseen adversarial attacks across three independent out-of-distribution benchmarks.",
      "Isolated each detection layer's marginal contribution through a controlled ablation study with evidence-tagged limitations."
    ],
    equation: "Decision(x) = Validate(Execute(Policy(L₁(x), L₂(x), L₃(x))))   ·   Latency < 100 ms",
    keywords: ["LLM Security", "Prompt Injection", "DeBERTa", "FAISS", "OWASP LLM Top 10", "Ablation Study"],
    link: "https://github.com/tusharr-mishra/malintent-llm-firewall",
    liveUrl: "https://malintent-firewall.vercel.app/",
  },
  {
    index: "R2",
    title: "Sentiment-Aware Multi-Task Network for Bitcoin Forecasting",
    status: "Manuscript in Preparation",
    date: "Oct 2026",
    venue: "Working Manuscript · Multimodal Time-Series & Financial NLP",
    abstract:
      "Constructs a leakage-free forecasting pipeline integrating over 22M+ tweets scored with FinBERT sentiment (500–1,000 tweets/day sampled), BTC-USD OHLCV market data, and on-chain metrics including hash rate, active addresses, and NVT ratio.",
    findings: [
      "Eliminated look-ahead bias across 22M+ social observations by enforcing strict temporal alignment across FinBERT sentiment sampling, OHLCV windows, and on-chain signals.",
      "Jointly optimized directional classification and return regression using a CNN-BiLSTM-Attention backbone with weighted multi-task loss.",
      "Delivered prediction attribution across sentiment, technical, and on-chain feature groups via SHAP interpretability."
    ],
    equation: "L = λ · L_cls + (1 − λ) · L_reg",
    keywords: ["Multi-Task Learning", "CNN-BiLSTM-Attention", "FinBERT", "SHAP", "On-Chain Metrics"],
    link: "https://github.com/tusharr-mishra?tab=repositories",
    liveUrl: null,
  },
  {
    index: "R3",
    title: "AeroAcoustix: Cabin Acoustic Design & Noise Mitigation",
    status: "Ongoing Journal Paper",
    date: "2026",
    venue: "InnovAero Competition 2026 · VIP Cabin Acoustic Engineering",
    abstract:
      "Ongoing journal research analyzing cabin acoustic propagation and active/passive noise mitigation architectures for next-generation VIP aircraft interiors under InnovAero 2026.",
    findings: [
      "Investigated structural acoustic attenuation and material damping trade-offs targeting low-frequency cabin noise mitigation in VIP aviation interiors.",
      "Structured experimental methodology, modeling assumptions, and design documentation publicly as part of ongoing journal preparation."
    ],
    equation: null,
    keywords: ["Acoustic Modeling", "Noise Mitigation", "Aviation Systems", "InnovAero 2026", "Ongoing Journal"],
    link: "https://github.com/tusharr-mishra/AeroAcoustix-InnovAero-2026",
    liveUrl: null,
  },
  {
    index: "R4",
    title: "PM-FSS: Predictive Maintenance & Failure Forecasting",
    status: "Technical Study · NASA CMAPSS",
    date: "Mar 2026",
    venue: "Aviation Prognostics · Run-to-Failure Engine Telemetry",
    abstract:
      "Surveys physics-based versus data-driven Remaining Useful Life (RUL) estimation, then builds a composite Health Index and bidirectional LSTM forecaster across 21 sensor channels of NASA CMAPSS run-to-failure turbofan engine data.",
    findings: [
      "Modeled progressive degradation across 21 multivariate sensor channels using a composite Health Index paired with a bidirectional LSTM forecaster.",
      "Reduced missed-failure scheduling risk by formulating a cost-benefit maintenance module with an asymmetric loss function penalizing late predictions more heavily than early alerts."
    ],
    equation: "Penalty(ŷ > y)  ≫  Penalty(ŷ < y)   ·   Asymmetric Risk-Aware Loss",
    keywords: ["NASA CMAPSS", "RUL Estimation", "BiLSTM", "Asymmetric Loss", "Predictive Maintenance"],
    link: "https://github.com/tusharr-mishra/aicraft-pm-fss",
    liveUrl: null,
  },
  {
    index: "R5",
    title: "Attention-Based Deep Neural Network for Flight Delay Prediction",
    status: "Research Study & Code",
    date: "Apr 2026",
    venue: "Applied Deep Learning · Aviation Operations Analytics",
    abstract:
      "Applies self-attention weighting inside a deep neural network to predict commercial flight delays from aviation scheduling and operational records, emphasizing feature importance and predictive accuracy.",
    findings: [
      "Improved interpretability of multi-factor delay drivers by integrating attention-weighted feature scoring into a deep neural network over structured aviation datasets.",
      "Published reproducible preprocessing, training, and evaluation notebooks openly on GitHub."
    ],
    equation: null,
    keywords: ["Attention Mechanism", "Deep Neural Networks", "Aviation Analytics", "Feature Importance"],
    link: "https://github.com/tusharr-mishra/flight-delay-prediction-dnn",
    liveUrl: null,
  },
];
