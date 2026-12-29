/**
 * =============================================================================
 * HOUR SOVANDETH — OBSIDIAN PORTFOLIO CENTRAL DATA LAYER
 * =============================================================================
 */

export const personalData = {
  name: "Hour Sovandeth",
  handle: "@sovandeth0063",
  collectionTag: "COLLECTION '26",
  rolePrefix: "An",
  roleHighlight: "AI Systems Builder",
  locationText: "based in Phnom Penh, KH.",
  heroDescription:
    "Building bilingual Khmer & English AI applications, production RAG pipelines, edge computer vision, and reliable backend systems as a Year 4 Data Science & Engineering student at RUPP.",
  profilePhoto: "/profile_pic.webp",
  profilePhotoAlt: "Hour Sovandeth — Portrait",
  resumeUrl: "/Hour_Sovandeth_Resume.pdf",
  email: "hoursovandeth@gmail.com",
  phone: "+855 93 803 941",
  location: "Phnom Penh, Cambodia",
  gpa: "3.93",
  university: "Royal University of Phnom Penh (RUPP)",
  yearLevel: "Year 4",
  degree: "B.Sc. Data Science & Engineering",
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/Sovandeth0063",
      handle: "@Sovandeth0063",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/sovandeth-hour-9b8365352",
      handle: "sovandeth-hour",
    },
    {
      name: "Resume",
      url: "/Hour_Sovandeth_Resume.pdf",
      handle: "PDF / CV",
    },
  ],
};

export const projectsData = [
  {
    id: "bilingual-rag",
    index: "01",
    year: "2026",
    category: "AI & RAG",
    categoryTag: "NLP & RETRIEVAL",
    status: "GDCE internship",
    role: "AI Engineering Intern · FastAPI · Qdrant",
    title: "Bilingual RAG Trade Regulatory Assistant",
    subtitle: "Khmer / English Customs Tariff Retrieval & Agentic Gateway",
    thumbnail: "/project/covers/bilingual-rag.webp",
    thumbnailAlt:
      "Illustration: Khmer and English customs documents feed an assistant that answers an import duty question and shows its source.",
    description:
      "Bilingual (Khmer/English) RAG assistant built during my GDCE internship for querying customs tariff schedules with grounded citations and SSE streaming.",
    challenge:
      "Customs officers and traders frequently search dense, bilingual Khmer/English tariff schedules where literal keyword lookup misses regulatory nuance and multi-turn clarifications.",
    solution:
      "Engineered a custom orchestration gateway with 3-tier session state, hybrid semantic vector search in Qdrant, cross-encoder reranking, and low-latency FastAPI Server-Sent Events streaming.",
    architecture: [
      "Document ingestion & Khmer/English normalization pipeline",
      "Qdrant hybrid vector index with cross-encoder reranking",
      "Custom orchestration gateway with 3-tier session state",
      "Dockerized FastAPI backend with real-time SSE token streaming",
    ],
    metrics: [
      "Evaluated directly against official GDCE customs tariff schedules",
      "Supports seamless Khmer & English cross-lingual querying",
      "Containerized microservice architecture ready for institutional deployment",
    ],
    tags: ["Python", "FastAPI", "Qdrant", "PyTorch", "Docker", "SSE Streaming"],
    codeUrl: "https://github.com/Sovandeth0063",
    demoUrl: "https://sovandeth0063.github.io/chatbot_slide/",
    demoLabel: "View Slides",
  },
  {
    id: "livestock-cv",
    index: "02",
    year: "2026",
    category: "Computer Vision",
    categoryTag: "EDGE AI & VISION",
    status: "E-Gen competition",
    role: "AI Developer & Project Lead · YOLOv8 · SORT",
    title: "Smart Sheep Sorter",
    subtitle: "Raspberry Pi Prototype That Sorts Sheep by Size",
    thumbnail: "/project/covers/livestock-cv.webp",
    thumbnailAlt:
      "Illustration: a camera detects one big and one small toy sheep and sends each to its own gate.",
    description:
      "Computer vision prototype that detects sheep, tracks each one and opens the right gate by size. Trained and tested on toy sheep for the E-Gen competition.",
    challenge:
      "Sorting animals by size by hand is slow, and a cloud-based system is hard to rely on where the internet connection is weak.",
    solution:
      "Trained YOLOv8 on toy-sheep images we collected, added SORT tracking so each animal is counted once, and connected the result to servo gates controlled by a Raspberry Pi.",
    architecture: [
      "Custom YOLOv8 detector trained on toy-sheep images",
      "SORT tracker keeping a stable ID for each animal",
      "Servo gates driven through Raspberry Pi GPIO pins",
      "SQLite event log, plus a PC simulation mode",
    ],
    metrics: [
      "99.5% mAPhttps://github.com/Sovandeth0063/0.5 on a small toy-sheep validation set",
      "ONNX version of the model for low-power hardware",
      "Built for the E-Gen Competition Program 2025",
    ],
    tags: ["YOLOv8", "OpenCV", "SORT", "Raspberry Pi", "ONNX", "SQLite", "Python"],
    codeUrl: "https://github.com/Sovandeth0063/e-gen_project_team_ifarm",
    demoUrl: null,
    demoLabel: null,
  },
  {
    id: "multi-agent-orchestrator",
    index: "03",
    year: "2026",
    category: "AI & RAG",
    categoryTag: "AI SYSTEMS · THESIS",
    status: "Final-year thesis",
    role: "Lead Researcher · Multi-Agent Runtime",
    title: "Open-Source Multi-Agent Orchestrator",
    subtitle: "Empirical Runtime Benchmarking vs. LangGraph, AutoGen & CrewAI",
    thumbnail: "/project/covers/multi-agent-orchestrator.webp",
    thumbnailAlt:
      "Illustration: an orchestrator receives a user question and routes it to the tax agent out of four agents.",
    description:
      "Final-year thesis evolving the GDCE custom gateway into a lightweight open-source multi-agent orchestrator with deterministic state transitions and empirical latency benchmarks.",
    challenge:
      "Existing agent frameworks often introduce heavy abstraction overhead, opaque state mutations, and unpredictable latency in production public-sector workflows.",
    solution:
      "Designed a lean, inspectable execution runtime with explicit state graphs, structured tool routing, and reproducible benchmark harnesses comparing LangGraph, AutoGen, and CrewAI.",
    architecture: [
      "Deterministic state-machine router with typed tool contracts",
      "3-tier memory persistence (ephemeral, session, long-term vector)",
      "Automated benchmark suite measuring p50/p95 latency & token efficiency",
      "Streaming observability hooks for step-by-step trace inspection",
    ],
    metrics: [
      "Benchmarked head-to-head against LangGraph, AutoGen, and CrewAI",
      "Built directly from real public-sector production gateway patterns",
      "Designed for low-overhead Python & FastAPI deployment",
    ],
    tags: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "Docker", "PyTorch"],
    codeUrl: "https://github.com/Sovandeth0063",
    demoUrl: null,
    demoLabel: null,
  },
  {
    id: "khmer-stt",
    index: "04",
    year: "2025",
    category: "AI & RAG",
    categoryTag: "SPEECH AI & NLP",
    status: "Team project",
    role: "Team Member · Whisper Fine-Tuning",
    title: "Khmer Speech-to-Text",
    subtitle: "Fine-Tuning OpenAI Whisper Small for Khmer",
    thumbnail: "/project/covers/khmer-stt.webp",
    thumbnailAlt:
      "Illustration: a microphone recording passes through Whisper Small and comes out as a Khmer sentence.",
    description:
      "Team project that fine-tunes OpenAI's Whisper Small model to transcribe Khmer speech, with a Gradio demo for recording or uploading audio.",
    challenge:
      "Khmer has little labelled speech data and is written without spaces between words, so general speech models often struggle with it.",
    solution:
      "Our team prepared a Khmer speech dataset, added LoRA/DoRA adapter layers to Whisper Small with the encoder frozen, and set up evaluation on a held-out test split.",
    architecture: [
      "Khmer audio resampled to 16 kHz with train/val/test splits",
      "Whisper Small with LoRA/DoRA adapters and a frozen encoder",
      "Training with Hugging Face Seq2SeqTrainer",
      "Gradio demo for microphone and file input",
    ],
    metrics: [
      "Full workflow from dataset preparation to a working demo",
      "Word error rate evaluation built into the training notebook",
      "Built as a team project at RUPP",
    ],
    tags: ["PyTorch", "Whisper", "LoRA / DoRA", "Transformers", "Gradio", "Python"],
    codeUrl: "https://github.com/Puthivuth10/KhmerASR_rupp",
    demoUrl: null,
    demoLabel: null,
  },
  {
    id: "smart-traffic",
    index: "05",
    year: "2025",
    category: "Computer Vision",
    categoryTag: "VISION & SIMULATION",
    status: "Simulation project",
    role: "Computer Vision & Simulation Engineer",
    title: "Smart Traffic Light Density Controller",
    subtitle: "Green-Light Timing Based on Counted Vehicles",
    thumbnail: "/project/covers/smart-traffic.webp",
    thumbnailAlt:
      "Illustration: a road junction where the direction with seven cars gets a longer green light than the one with a single car.",
    description:
      "Counts vehicles in traffic video with YOLO, then uses the counts to set green-light time in a Pygame intersection simulation.",
    challenge:
      "Fixed-timer lights give every direction the same green time, even when one road is empty and another is backed up.",
    solution:
      "YOLO and SORT count each vehicle once as it crosses a line. The counts are weighted by vehicle type and converted into a green-light time between 15 and 90 seconds.",
    architecture: [
      "YOLOv11 vehicle detection on a masked road area",
      "SORT tracking and line-crossing counts by vehicle type",
      "SQLite storage with CSV export",
      "Pygame simulations of smart and fixed-timer signals",
    ],
    metrics: [
      "Green time adapts to vehicle count and vehicle type",
      "Smart and traditional signal simulations to compare",
    ],
    tags: ["Python", "YOLOv11", "OpenCV", "SORT", "Pygame", "SQLite"],
    codeUrl: "https://github.com/Sovandeth0063/smart_traffic_signal.rupp",
    demoUrl: null,
    demoLabel: null,
  },
  {
    id: "supply-chain-bi",
    index: "06",
    year: "2025",
    category: "Systems & BI",
    categoryTag: "DATA ENGINEERING & BI",
    status: "Data analytics project",
    role: "Data Engineer · PostgreSQL · Power BI",
    title: "Supply Chain Forecasting & HR Analytics",
    subtitle: "PostgreSQL ETL Pipelines, Demand Velocity & Executive BI",
    thumbnail: "/project/covers/supply-chain-bi.webp",
    thumbnailAlt:
      "Illustration: stock and staff data flow into PostgreSQL and appear as a stock forecast and payroll chart.",
    description:
      "Automated PostgreSQL data pipelines, time-series demand forecasting models, and executive Power BI dashboards tracking inventory velocity and payroll KPIs.",
    challenge:
      "Fragmented spreadsheets and manual reporting delayed stock replenishment and obscured operational payroll trends across departments.",
    solution:
      "Built normalized PostgreSQL schemas, Python/Pandas ETL jobs with Statsmodels forecasting, and interactive Power BI views for leadership decision-making.",
    architecture: [
      "Normalized PostgreSQL relational warehouse & automated SQL views",
      "Python + Statsmodels demand velocity & reorder-point forecasting",
      "Interactive Power BI executive dashboards for payroll & inventory KPIs",
    ],
    metrics: [
      "Unified SQL + Power BI reporting across supply chain and HR metrics",
      "Automated anomaly detection and stock velocity forecasting",
    ],
    tags: ["PostgreSQL", "Power BI", "SQL", "Python", "Pandas", "FastAPI"],
    codeUrl: "https://github.com/Sovandeth0063",
    demoUrl: null,
    demoLabel: null,
  },
  {
    id: "veritext",
    index: "07",
    year: "2026",
    category: "AI & RAG",
    categoryTag: "NLP & TEXT SIMILARITY",
    status: "Course project",
    role: "NLP Developer · FastAPI · React",
    title: "VeriText Plagiarism Detector",
    subtitle: "Finds Exact Copies, Light Edits and Paraphrases",
    thumbnail: "/project/covers/veritext.webp",
    thumbnailAlt:
      "Illustration: sentences in two texts are matched and coloured as exact copy, light edit, paraphrase or original.",
    description:
      "Compares two documents sentence by sentence and labels each one as an exact copy, lightly edited, paraphrased or original.",
    challenge:
      "Word matching misses paraphrases, while meaning-based matching alone can't tell a direct copy from a rewrite.",
    solution:
      "Combined word overlap (Jaccard and TF-IDF) with Sentence-BERT meaning scores, then applied clear rules so every label can be explained in the web dashboard.",
    architecture: [
      "Text extraction from TXT, PDF and DOCX files",
      "Candidate search with MinHash LSH, BM25 and FAISS",
      "Scoring with Jaccard, TF-IDF and Sentence-BERT",
      "FastAPI backend with a React results dashboard",
    ],
    metrics: [
      "79.7% accuracy across four labels on 74 test sentences",
      "Found every copied sentence, but wrongly flagged 30.6% of originals",
      "Benchmark includes ablation and error analysis",
    ],
    tags: ["Python", "Sentence-BERT", "FastAPI", "React", "FAISS", "scikit-learn"],
    codeUrl: "https://github.com/Sovandeth0063/NLP_Plagiarism_checks",
    demoUrl: null,
    demoLabel: null,
  },
  {
    id: "sangkat-connect",
    index: "08",
    year: "2026",
    category: "Systems & BI",
    categoryTag: "CIVIC TECH & BOTS",
    status: "Working demo",
    role: "Bot Developer · Python · Claude API",
    title: "SangkatConnect",
    subtitle: "Khmer Telegram Bot for Commune Services",
    thumbnail: "/project/covers/sangkat-connect.webp",
    thumbnailAlt:
      "Illustration: a clerk's rough notes become text, a flyer and a voice note in a Khmer Telegram bot with five large buttons.",
    description:
      "Telegram bot demo that gives residents emergency numbers, document guides and commune news in Khmer with one or two taps.",
    challenge:
      "Older residents can find it hard to look up local services online, and commune clerks have little time to prepare clear announcements.",
    solution:
      "Residents use large Khmer buttons with no typing needed. Clerks type rough notes, and an AI helper drafts the post, a flyer and a Khmer voice note for them to check before publishing.",
    architecture: [
      "Khmer button menus with typed-keyword matching",
      "Clerk and super-admin roles with an audit log",
      "AI helper that turns notes into text, flyer and voice",
      "SQLite data store with 1,661 communes loaded",
    ],
    metrics: [
      "Demo set up for Sangkat Tonle Basak, Phnom Penh",
      "Clerks preview every AI draft before it is posted",
      "Resident and clerk flows covered by offline tests",
    ],
    tags: ["Python", "Telegram Bot", "Claude API", "SQLite", "Khmer NLP"],
    codeUrl: "https://github.com/Sovandeth0063/service_bot",
    demoUrl: null,
    demoLabel: null,
  },
  {
    id: "khmer-tokenizer",
    index: "09",
    year: "2026",
    category: "AI & RAG",
    categoryTag: "KHMER NLP LIBRARY",
    status: "Open-source library",
    role: "Library Developer · Python",
    title: "Khmer Word Tokenizer",
    subtitle: "Splits Khmer Text into Words Without a GPU",
    thumbnail: "/project/covers/khmer-tokenizer.webp",
    thumbnailAlt:
      "Illustration: a Khmer sentence without spaces is split into four words meaning I, love, country and Cambodia.",
    description:
      "Lightweight Python library that cleans Khmer text and splits it into words, with a command-line tool and a small web page.",
    challenge:
      "Khmer is usually written without spaces between words, so search and language tools need a reliable way to find where each word ends.",
    solution:
      "Built a pipeline that fixes Khmer Unicode, keeps character clusters together, and finds words with a dictionary-backed engine or two-way maximal matching.",
    architecture: [
      "Khmer Unicode clean-up and mark reordering",
      "Khmer Character Cluster (KCC) splitting",
      "Word matching with a trie dictionary or BiMM",
      "Python API, command-line tool and local web page",
    ],
    metrics: [
      "Runs on CPU with no deep-learning framework",
      "Automated tests, linting and package builds in CI",
      "MVP stage: accuracy not yet measured on a labelled corpus",
    ],
    tags: ["Python", "Khmer NLP", "Trie", "Unicode", "CLI", "GitHub Actions"],
    codeUrl: "https://github.com/Sovandeth0063/khmer_words_tokenizer",
    demoUrl: null,
    demoLabel: null,
  },
];

export const techStackData = [
  {
    id: "python",
    name: "Python",
    short: "Py",
    category: "Core Stack",
    disciplines: ["Core Stack", "AI & NLP", "Backend & Data"],
    role: "Primary Engineering Language",
    summary:
      "Core language for AI/ML research, FastAPI microservices, data pipelines, traffic simulation, and multi-agent orchestration.",
    projectIds: [
      "bilingual-rag",
      "livestock-cv",
      "multi-agent-orchestrator",
      "khmer-stt",
      "smart-traffic",
      "supply-chain-bi",
      "veritext",
      "sangkat-connect",
      "khmer-tokenizer",
    ],
  },
  {
    id: "pytorch",
    name: "PyTorch",
    short: "PT",
    category: "AI & NLP",
    disciplines: ["Core Stack", "AI & NLP", "Vision & Analytics"],
    role: "Deep Learning & Model Fine-Tuning",
    summary:
      "Used for fine-tuning Whisper for Khmer speech, cross-encoder rerankers, and YOLOv8 vision models.",
    projectIds: ["bilingual-rag", "livestock-cv", "khmer-stt", "multi-agent-orchestrator"],
  },
  {
    id: "fastapi",
    name: "FastAPI & SSE",
    short: "FA",
    category: "Backend & Data",
    disciplines: ["Core Stack", "Backend & Data"],
    role: "Async API & Streaming Services",
    summary:
      "High-throughput async REST and Server-Sent Events streaming gateways powering bilingual RAG and multi-agent responses.",
    projectIds: ["bilingual-rag", "multi-agent-orchestrator", "supply-chain-bi", "veritext"],
  },
  {
    id: "qdrant",
    name: "Qdrant Vector DB",
    short: "QD",
    category: "AI & NLP",
    disciplines: ["Core Stack", "AI & NLP", "Backend & Data"],
    role: "Semantic Search & Hybrid Retrieval",
    summary:
      "Vector indexing, metadata filtering, and bilingual Khmer/English semantic retrieval for customs regulatory search.",
    projectIds: ["bilingual-rag"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL & SQL",
    short: "PG",
    category: "Backend & Data",
    disciplines: ["Core Stack", "Backend & Data", "Vision & Analytics"],
    role: "Relational Data Modeling & Analytics",
    summary:
      "Schema design, query optimization, session state persistence, and analytical ETL pipelines for enterprise BI.",
    projectIds: ["multi-agent-orchestrator", "supply-chain-bi"],
  },
  {
    id: "docker",
    name: "Docker & Linux",
    short: "DK",
    category: "Backend & Data",
    disciplines: ["Core Stack", "Backend & Data"],
    role: "Containerization & Reproducible Deploys",
    summary:
      "Containerized microservice orchestration for FastAPI, Qdrant, and multi-agent runtime benchmarks.",
    projectIds: ["bilingual-rag", "multi-agent-orchestrator"],
  },
  {
    id: "yolov8",
    name: "YOLOv8 & OpenCV",
    short: "CV",
    category: "Vision & Analytics",
    disciplines: ["Core Stack", "Vision & Analytics"],
    role: "Real-Time Edge Computer Vision",
    summary:
      "Custom object detection, SORT multi-object tracking, and vehicle counting for traffic signals.",
    projectIds: ["livestock-cv", "smart-traffic"],
  },
  {
    id: "transformers",
    name: "Transformers & NLP",
    short: "HF",
    category: "AI & NLP",
    disciplines: ["Core Stack", "AI & NLP"],
    role: "Khmer / English Language & Speech",
    summary:
      "Khmer speech recognition, sentence embeddings for text similarity, and cross-encoder retrieval reranking.",
    projectIds: ["bilingual-rag", "khmer-stt", "veritext"],
  },
  {
    id: "langgraph",
    name: "Multi-Agent Systems",
    short: "MA",
    category: "AI & NLP",
    disciplines: ["AI & NLP", "Backend & Data"],
    role: "Orchestration & State Graphs",
    summary:
      "Custom orchestration gateways, LangGraph Socratic tutoring microservices, and runtime benchmarking vs. AutoGen & CrewAI.",
    projectIds: ["multi-agent-orchestrator", "bilingual-rag"],
  },
  {
    id: "powerbi",
    name: "Power BI & Pandas",
    short: "BI",
    category: "Vision & Analytics",
    disciplines: ["Vision & Analytics", "Backend & Data"],
    role: "Executive Dashboards & Forecasting",
    summary:
      "Exploratory data analysis, Statsmodels forecasting, and interactive KPI dashboards for supply chain and HR.",
    projectIds: ["supply-chain-bi"],
  },
  {
    id: "aws",
    name: "AWS Cloud & ML",
    short: "AW",
    category: "Backend & Data",
    disciplines: ["Backend & Data"],
    role: "Cloud Infrastructure & SageMaker",
    summary:
      "AWS Academy Machine Learning Foundations graduate with cloud deployment and model pipeline fundamentals.",
    projectIds: ["bilingual-rag", "multi-agent-orchestrator"],
  },
  {
    id: "figma-ui",
    name: "Figma & React UI",
    short: "UI",
    category: "Vision & Analytics",
    disciplines: ["Vision & Analytics"],
    role: "Human-Centered UX/UI Systems",
    summary:
      "Grade A UX/UI Design graduate (IT Academy STEP) building clean, accessible interfaces for AI products.",
    projectIds: ["bilingual-rag", "supply-chain-bi", "veritext"],
  },
];

export const expertiseData = [
  {
    id: "exp-rag",
    index: "01",
    titlePlain: "Bilingual AI &",
    titleItalic: "RAG Systems",
    shortTags: "FastAPI · Qdrant · PyTorch · SSE",
    description:
      "Architecting accurate Khmer and English retrieval-augmented generation systems, custom orchestration gateways, and low-latency streaming APIs for public-sector and enterprise knowledge bases.",
    deliverables: [
      "Hybrid Qdrant vector indexing & cross-encoder reranking",
      "3-tier session state & custom agentic gateways",
      "FastAPI Server-Sent Events (SSE) token streaming",
      "Empirical evaluation against official domain corpora",
    ],
    featuredProjectId: "bilingual-rag",
  },
  {
    id: "exp-cv",
    index: "02",
    titlePlain: "Computer Vision &",
    titleItalic: "Edge AI",
    shortTags: "YOLOv8 · SORT · OpenCV · PyTorch",
    description:
      "Training and optimizing real-time object detection and multi-object tracking pipelines that are designed for small edge devices, from farm animal sorting to smart traffic signals.",
    deliverables: [
      "Custom YOLO training on self-collected images",
      "SORT tracking so each object is counted once",
      "Raspberry Pi gate control from detection results",
      "ONNX model export for low-power hardware",
    ],
    featuredProjectId: "livestock-cv",
  },
  {
    id: "exp-backend",
    index: "03",
    titlePlain: "Backend &",
    titleItalic: "Multi-Agent Systems",
    shortTags: "Python · PostgreSQL · Docker · Benchmarks",
    description:
      "Engineering containerized Python backends, relational data models, and deterministic multi-agent orchestrators built for observability, low overhead, and reliability.",
    deliverables: [
      "Dockerized FastAPI microservices & REST/SSE APIs",
      "PostgreSQL schema design & automated ETL jobs",
      "Multi-agent runtime benchmarking (LangGraph / AutoGen)",
      "Whisper fine-tuning workflow for Khmer speech",
    ],
    featuredProjectId: "multi-agent-orchestrator",
  },
  {
    id: "exp-analytics",
    index: "04",
    titlePlain: "Analytics &",
    titleItalic: "Human-Centered UI",
    shortTags: "Power BI · SQL · Figma · React",
    description:
      "Turning complex operational datasets into executive BI dashboards and pairing AI backends with clean, intuitive interfaces grounded in formal UX/UI design training.",
    deliverables: [
      "Executive Power BI & SQL KPI dashboards",
      "Demand forecasting & traffic signal simulation",
      "UX research, wireframing & Figma design systems",
      "Interactive React & Tailwind web interfaces",
    ],
    featuredProjectId: "supply-chain-bi",
  },
];

export const highlightsData = {
  stats: [
    {
      index: "01 · HIGHLIGHT",
      value: "Year 4",
      title: "Data Science & Engineering",
      detail: "Royal University of Phnom Penh — GPA 3.93 (Top 1%)",
    },
    {
      index: "02 · HIGHLIGHT",
      value: "9",
      title: "AI & Engineering Projects",
      detail: "Bilingual RAG, Khmer NLP, Edge Vision & Multi-Agent",
    },
    {
      index: "03 · HIGHLIGHT",
      value: "16",
      title: "Credentials & Honors",
      detail: "Techo Scholar, AWS ML, Khmer Enterprise, IELTS 7.0 & MoEYS",
    },
    {
      index: "04 · HIGHLIGHT",
      value: "E-Gen",
      title: "Competition Participant",
      detail: "E-Gen Competition Program 2025, sheep-sorting vision project",
    },
  ],
  aboutHeadingPlain: "Crafting AI systems with",
  aboutHeadingItalic: "clarity & reliability",
  aboutBio:
    "During my AI Engineering internship at the General Department of Customs and Excise (GDCE), I built a bilingual Khmer/English customs assistant using FastAPI, Qdrant, and Docker. My final-year thesis turns that gateway into an open-source multi-agent orchestrator benchmarked against LangGraph, AutoGen, and CrewAI.",
  resumeSummary:
    "Year 4 B.Sc. Data Science & Engineering student at Royal University of Phnom Penh (GPA 3.93). During my AI Engineering internship at the General Department of Customs and Excise (GDCE), I built a bilingual Khmer/English customs assistant using FastAPI, Qdrant, and Docker. My final-year thesis turns that gateway into an open-source multi-agent orchestrator benchmarked against LangGraph, AutoGen, and CrewAI.",
  timeline: [
    {
      index: "01",
      tag: "AI Engineering · Public Sector",
      organization: "General Department of Customs and Excise (GDCE)",
      role: "AI Engineering Intern",
      date: "Feb 2026 – Aug 2026",
      bullets: [
        "Built a bilingual Khmer/English AI chatbot for customs officers and traders to query tariff schedules accurately.",
        "Architected end-to-end Qdrant vector indexing, cross-encoder reranking, 3-tier session state, and FastAPI SSE streaming.",
      ],
    },
    {
      index: "02",
      tag: "Competition · Edge AI",
      organization: "E-Gen Competition Program 2025",
      role: "AI Developer & Project Lead",
      date: "Feb 2026",
      bullets: [
        "Trained YOLOv8 on toy-sheep images and added SORT tracking, reaching 99.5% mAP@0.5 on a small validation set.",
        "Built a Raspberry Pi prototype that opens servo gates to sort sheep by size.",
      ],
    },
    {
      index: "03",
      tag: "Community & Education · MoEYS",
      organization: "Ministry of Education, Youth and Sports (Cambodia)",
      role: "Digital Literacy Teacher — Volunteer",
      date: "May 2025 – Feb 2026",
      bullets: [
        "Taught high school students digital literacy, online safety, and practical technology workflows for university readiness.",
        "Recognized by MoEYS for youth empowerment and public education impact alongside GDG on Campus AI workshops.",
      ],
    },
    {
      index: "04",
      tag: "Academic Foundation · GPA 3.93",
      organization: "Royal University of Phnom Penh & IT Academy STEP",
      role: "B.Sc. Data Science & Engineering · UX/UI Design",
      date: "2024 – Present",
      bullets: [
        "Top 1% academic cohort (GPA 3.93 / 4.00) and Techo Digital Talent Scholar (MPTC Cambodia).",
        "Completed Intensive UX/UI Design (Grade A, IT Academy STEP) and IELTS Academic Band 7.0 (CEFR C1).",
      ],
    },
  ],
};

export const galleryData = {
  eyebrow: "EVENTS & MILESTONES GALLERY",
  titlePlain: "Events &",
  titleItalic: "milestones",
  description:
    "Moments from the E-Gen Competition Program, Khmer Enterprise University Venture Capital 2026, Techo Digital Talent Scholarship recognition, and bilingual AI showcases.",
  metaLine: "04 FEATURED FRAMES · 2023 – 2026",
  frames: [
    {
      id: "frame-techo",
      title: "Techo Digital Talent Scholarship",
      subtitle: "MPTC CAMBODIA · 2024",
      image: "/certificate/techo_digital_talent_scholarship.webp",
      caption:
        "Awarded the 2024 Techo Digital Talent Scholarship by Minister Chea Vandeth (MPTC) for Data Science & Engineering at RUPP.",
      position: "top-left",
    },
    {
      id: "frame-uvc",
      title: "University Venture Capital 2026",
      subtitle: "KHMER ENTERPRISE · 2026",
      image: "/certificate/khmer_enterprise_uvc_2026.webp",
      caption:
        "Certificate of Appreciation from Khmer Enterprise for participating in the University Venture Capital Program (Aug – Nov 2026).",
      position: "bottom-left",
    },
    {
      id: "frame-egen",
      title: "E-Gen Competition Program",
      subtitle: "DIRECTORATE OF YOUTH · 2026",
      image: "/certificate/egen_competition_certificate.webp",
      caption:
        "Certificate of Participation from the Directorate General of Youth for the E-Gen Competition Program 2025, where I entered a YOLOv8 sheep-sorting prototype.",
      position: "top-right",
    },
    {
      id: "frame-silver",
      title: "Academic Excellence Silver Award",
      subtitle: "PREAH SISOWATH · 98.782%",
      image: "/certificate/itc_silver_award.webp",
      caption:
        "Academic Excellence Silver Plate honoring BacII National Exam Grade B (98.782 percentile, Grade A in Mathematics & Physics).",
      position: "bottom-right",
    },
  ],
};

export const competitionsData = [
  {
    id: "uvc",
    category: "competition",
    result: "Participant",
    name: "University Venture Capital 2026",
    organizer: "Khmer Enterprise",
    date: "August to November 2026",
    detail:
      "I joined this startup program with ReanMore, an AI homework assistant for primary school students. It explains each question step by step, so children can finish assignments on their own.",
    certificate: "/certificate/khmer_enterprise_uvc_2026.webp",
    photos: [
      {
        src: "/events/uvc-team.webp",
        alt: "Three teammates holding certificates beside the ReanMore banner",
      },
      {
        src: "/events/uvc-banner.webp",
        alt: "Looking at the certificate next to the ReanMore banner",
      },
      {
        src: "/events/uvc-certificate.webp",
        alt: "University Venture Capital certificate from Khmer Enterprise",
      },
    ],
  },
  {
    id: "egen",
    category: "competition",
    result: "Participant",
    name: "E-Gen Competition Program 2025",
    organizer: "Directorate General of Youth",
    date: "February 2026",
    detail:
      "I entered with the Smart Sheep Sorter, a camera system that detects sheep, tracks each one and opens the right gate by size. It was trained and tested on toy sheep.",
    projectId: "livestock-cv",
    certificate: "/certificate/egen_competition_certificate.webp",
    photos: [
      {
        src: "/events/egen-team.webp",
        alt: "Team members sitting together at the conference table",
      },
      {
        src: "/events/egen-laptop.webp",
        alt: "Working on a laptop during the program",
      },
      {
        src: "/events/egen-group.webp",
        alt: "Group photo of the E-Gen participants",
      },
      {
        src: "/events/egen-certificate.webp",
        alt: "E-Gen Competition Program certificate of participation",
      },
    ],
  },
  {
    id: "digital-literacy-volunteer",
    category: "community",
    result: "Volunteer Teacher",
    name: "Digital Literacy Program — Volunteer Teacher",
    organizer: "Ministry of Education, Youth and Sport (MoEYS)",
    date: "May 2025 – February 2026",
    detail:
      "Taught high school students digital literacy, online safety—including Passkey account protection—and practical technology workflows alongside a volunteer teaching team.",
    photos: [
      {
        src: "/events/digital-literacy-class.webp",
        alt: "Selfie with a full high school classroom of students after a digital literacy session",
      },
      {
        src: "/events/digital-literacy-stage.webp",
        alt: "Presenting on stage about Passkey online account security to high school students",
      },
      {
        src: "/events/digital-literacy-facilitator.webp",
        alt: "Facilitating the workshop from the presenter table with a laptop",
      },
      {
        src: "/events/digital-literacy-prep.webp",
        alt: "Volunteer team reviewing pre-event slides during a preparation meeting",
      },
      {
        src: "/events/digital-literacy-appreciation.webp",
        alt: "Holding the framed MoEYS and Smart Digital Literacy Program certificate of appreciation",
      },
    ],
  },
  {
    id: "ace-graduation",
    category: "graduation",
    result: "Pass with Distinction · IELTS 7.0",
    name: "ACE General English Program Graduation",
    organizer: "Australian Centre for Education (ACE) · IDP Cambodia",
    date: "June 20, 2025",
    detail:
      "Graduated from the ACE General English Program with Pass with Distinction honors (verified certificate GEP-PP-25/1499), paired with an IELTS Academic Overall Band 7.0 (Listening 8.0, Reading 7.0, Writing 6.0, Speaking 6.0).",
    certificate: "/certificate/ace_gep_distinction.webp",
    photos: [
      {
        src: "/events/ace-ceremony-classmate.webp",
        alt: "Standing with a classmate holding certificates at the ACE General English Program Graduation Ceremony",
      },
      {
        src: "/events/ace-ceremony-flowers.webp",
        alt: "At the ACE Graduation Ceremony arch holding the certificate alongside a graduation bouquet",
      },
      {
        src: "/events/ace-certificate-outdoor.webp",
        alt: "Holding the open ACE Certificate of Completion on campus",
      },
      {
        src: "/events/ace-bouquet-certificate.webp",
        alt: "Close-up of the ACE Pass with Distinction certificate and graduation flowers",
      },
      {
        src: "/events/ace-verified-ielts.webp",
        alt: "Verified ACE completion record and official IDP IELTS Overall 7.0 score breakdown",
      },
    ],
  },
  {
    id: "step-graduation",
    category: "graduation",
    result: "Grade A Distinction",
    name: "IT Academy STEP — UX/UI Design Graduation",
    organizer: "IT Academy STEP Institute Cambodia",
    date: "June 1, 2025",
    detail:
      "Completed the 20-hour intensive UX/UI Design short course with Grade A distinction, covering user research, wireframing, Figma prototyping, and human-centered interface systems.",
    certificate: "/certificate/step_uiux_certificate.webp",
    photos: [
      {
        src: "/events/step-class.webp",
        alt: "Graduating UX/UI Design cohort holding certificates at IT Academy STEP Cambodia",
      },
      {
        src: "/events/step-ceremony.webp",
        alt: "Receiving the UX/UI Design certificate from the instructor at IT Academy STEP",
      },
      {
        src: "/events/step-certificate.webp",
        alt: "Official IT Academy STEP Certificate of Completion for the 20-hour UX/UI Design short course",
      },
    ],
  },
  {
    id: "engineering-day",
    category: "competition",
    result: "3rd award",
    name: "7th Engineering Day Awards",
    organizer: "Faculty of Engineering, Royal University of Phnom Penh",
    date: "October 26, 2024",
    detail:
      "Our team of five built a compost machine that uses sensors, a microcontroller and an air pump to keep food waste composting without constant checking. It placed third among first-year Data Science and Engineering projects.",
    certificate: "/events/engineering-day-certificate.webp",
    photos: [
      {
        src: "/events/engineering-day-stage.webp",
        alt: "Student teams on stage as the third-place project is announced",
      },
      {
        src: "/events/engineering-day-booth.webp",
        alt: "The compost machine prototype and its poster at the exhibition",
      },
      {
        src: "/events/engineering-day-certificate.webp",
        alt: "Engineering Day certificate for the 3rd award",
      },
    ],
  },
  {
    id: "western-gep-graduation",
    category: "graduation",
    result: "Advanced Course (L12) Graduate",
    name: "Western International School — GEP Graduation",
    organizer: "Western International School · General English Program",
    date: "September 14, 2024",
    detail:
      "Graduated with the Class of 2024 after completing the General English Program Advanced Course (Level 12) at Western International School in Phnom Penh.",
    photos: [
      {
        src: "/events/western-gep-stage.webp",
        alt: "Receiving the gold-framed GEP Certificate of Completion on stage at Western International School",
      },
      {
        src: "/events/western-gep-classmates.webp",
        alt: "Six Class of 2024 graduates in caps and gowns holding framed certificates in front of the Western GEP backdrop",
      },
      {
        src: "/events/western-gep-cohort.webp",
        alt: "Full graduating GEP cohort holding certificates together on the auditorium stage",
      },
      {
        src: "/events/western-gep-trio.webp",
        alt: "Three graduates in caps, gowns, and sunglasses celebrating outdoors",
      },
      {
        src: "/events/western-gep-certificate.webp",
        alt: "Gold-framed Western International School Certificate of Completion for the Advanced Course L12",
      },
    ],
  },
  {
    id: "caribou",
    category: "competition",
    result: "21st of 396",
    name: "Caribou Mathematics Contest",
    organizer: "Caribou Contests · New Generation School, Preah Sisowath High School",
    date: "October 2021 – February 2023",
    detail:
      "Competed across six international math rounds from Grade 9/10 through Grade 11/12, earning multiple Top 50% certificates and peaking at 21st of 396 in January 2023 and 42nd of 374 in February 2023.",
    certificate: "/certificate/caribou_math_contest.webp",
    photos: [
      {
        src: "/events/caribou-21st-2023.webp",
        alt: "Caribou Mathematics Contest Certificate of Achievement for ranking 21st of 396 in January 2023",
      },
      {
        src: "/events/caribou-42nd-2023.webp",
        alt: "Caribou Mathematics Contest Certificate of Achievement for ranking 42nd of 374 in February 2023",
      },
      {
        src: "/events/caribou-top50-nov2022.webp",
        alt: "Caribou Mathematics Contest Top 50% Certificate of Achievement from November 2022",
      },
      {
        src: "/events/caribou-part-jan2022.webp",
        alt: "Caribou Mathematics Contest Grade 9 and 10 Certificate of Participation from January 2022",
      },
      {
        src: "/events/caribou-part-oct2021.webp",
        alt: "Caribou Mathematics Contest Grade 9 and 10 Certificate of Participation from October 2021",
      },
    ],
  },
  {
    id: "rubber-band-plane",
    category: "competition",
    result: "Participant",
    name: "Rubber Band Plane Competition",
    organizer: "Air & Tech Competitions · Union of Youth Federations of Cambodia (UYFC)",
    date: "Air & Tech Show",
    detail:
      "Participated in the Air & Tech Competitions Rubber Band Plane Competition workshops and qualifying sessions, designing and testing lightweight rubber-band-powered planes.",
    photos: [
      {
        src: "/events/rubber-band-plane-group.webp",
        alt: "Group photo of participants and organizers in front of the Rubber Band Plane Competition banner",
      },
      {
        src: "/events/rubber-band-plane-session-1.webp",
        alt: "Students seated in the auditorium during the Rubber Band Plane Competition briefing",
      },
      {
        src: "/events/rubber-band-plane-session-2.webp",
        alt: "Participants and Air and Tech Competitions staff during the workshop session",
      },
    ],
  },
  {
    id: "outstanding-students",
    category: "competition",
    result: "Participant",
    name: '1st National Outstanding Student Competition ("Aspirations")',
    organizer: "Ministry of Education, Youth and Sport (MoEYS)",
    date: "December 10, 2021",
    detail:
      "Represented New Generation School, Preah Sisowath High School with a five-student team in MoEYS's first national project-based learning competition (បំណងប្រាថ្នា).",
    certificate: "/certificate/aspirations_moeys_2021.webp",
    photos: [
      {
        src: "/events/aspirations-event.webp",
        alt: "School team taking a photo at the 1st National Outstanding Student Competition Aspirations event",
      },
      {
        src: "/events/aspirations-team.webp",
        alt: "Teammates holding their red Aspirations certificates outdoors in front of the event sign",
      },
      {
        src: "/events/aspirations-selfie.webp",
        alt: "Group selfie with teammates holding MoEYS competition certificates",
      },
      {
        src: "/events/aspirations-certificate.webp",
        alt: "Official MoEYS Certificate of Participation signed by the Minister of Education for the 1st National Outstanding Student Competition",
      },
    ],
  },
  {
    id: "asean-data-explorer",
    result: "Top 10 finalist",
    name: "ASEAN Data Explorer",
  },
  {
    id: "ai-in-motion",
    result: "Top 30 finalist",
    name: "AI in Motion",
    detail: "Organized by First Wave",
  },
  {
    id: "venture-spark",
    result: "Competing",
    name: "Venture Spark 2027",
    detail: "Supported by RIC",
  },
];

export const credentialsData = {
  summary:
    "16 verified certificates and competitive honors across MPTC Cambodia, AWS Academy, Khmer Enterprise, CADT/UNESCO, IDP IELTS, EF SET, ACE, IT Academy STEP, and MoEYS.",
  authorities: [
    "MPTC Cambodia",
    "AWS Academy",
    "Khmer Enterprise",
    "CADT · UNESCO",
    "IDP IELTS",
    "EF SET",
    "ACE Cambodia",
    "IT Academy STEP",
    "MoEYS",
    "RUPP",
  ],
  items: [
    {
      id: "cert-techo",
      index: "01",
      type: "certificate",
      issuer: "MPTC Cambodia",
      title: "Techo Digital Talent Scholarship",
      date: "Mar 2024",
      description:
        "Official Ministerial Recognition awarded by Minister Chea Vandeth (MPTC) to pursue B.Sc. Data Science & Engineering at RUPP.",
      tags: ["National Scholarship", "Academic Merit"],
      image: "/certificate/techo_digital_talent_scholarship.webp",
      pdfUrl: null,
      verifyUrl: "https://mptc.gov.kh",
      featured: true,
    },
    {
      id: "cert-aws-ml",
      index: "02",
      type: "certificate",
      issuer: "AWS Academy",
      title: "AWS Academy Graduate — Machine Learning Foundations",
      date: "Jun 2024",
      description:
        "20-hour accredited curriculum covering AWS ML pipelines, feature engineering, SageMaker deployment, and cloud ML architectures.",
      tags: ["Cloud ML", "SageMaker"],
      image: "/certificate/aws_ml_foundations.webp",
      pdfUrl:
        "/certificate/AWS_Academy_Graduate___AWS_Academy_Machine_Learning_Foundations_Badge20250703-26-rp9fxb.pdf",
      verifyUrl: "https://www.credly.com/go/igPbE3gz",
      featured: true,
    },
    {
      id: "cert-khmer-enterprise",
      index: "03",
      type: "certificate",
      issuer: "Khmer Enterprise",
      title: "University Venture Capital Program 2026",
      date: "Aug – Nov 2026",
      description:
        "Certificate of Appreciation from Khmer Enterprise (KE) for completing the University Venture Capital entrepreneurship and venture-building program.",
      tags: ["Venture Capital", "Startup Ecosystem"],
      image: "/certificate/khmer_enterprise_uvc_2026.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "cert-cadt-ai",
      index: "04",
      type: "certificate",
      issuer: "CADT · UNESCO · AWS",
      title: "Introduction to AI with Teachable Machine",
      date: "Nov 2025",
      description:
        "Recognized completion of applied AI model engineering co-organized by Cambodia Academy of Digital Technology, UNESCO, and AWS.",
      tags: ["Applied AI", "CADT"],
      image: "/certificate/cadt_certificate.webp",
      pdfUrl: "/certificate/CADT-certificate.pdf",
      verifyUrl: "https://cadt.edu.kh",
      featured: false,
    },
    {
      id: "cert-ielts",
      index: "05",
      type: "certificate",
      issuer: "IDP / British Council",
      title: "IELTS Academic — Band 7.0 (CEFR C1)",
      date: "Jun 2025",
      description:
        "Official Test Report Form: Overall 7.0 (Listening 8.0, Reading 7.0, Writing 6.0, Speaking 6.0) for international technical communication.",
      tags: ["CEFR C1", "Band 7.0"],
      image: "/certificate/ace_ielts_certificate.webp",
      pdfUrl: null,
      verifyUrl: "https://ielts.org/verify",
      featured: false,
    },
    {
      id: "cert-efset",
      index: "06",
      type: "certificate",
      issuer: "EF SET",
      title: "EF SET English Certificate — 68/100 (C1 Advanced)",
      date: "Sep 2026",
      description:
        "Verified C1 Advanced English proficiency: Reading C2 Proficient (74), Listening C2 Proficient (72), Speaking C1 Advanced (65), Writing B2 (59).",
      tags: ["C1 Advanced", "Reading & Listening C2"],
      image: "/certificate/ef_set_certificate.webp",
      pdfUrl: null,
      verifyUrl: "https://cert.efset.org/BSyBL1",
      featured: false,
    },
    {
      id: "cert-ace-gep",
      index: "07",
      type: "certificate",
      issuer: "ACE Cambodia · IDP",
      title: "General English Program — Pass with Distinction",
      date: "Jun 2025",
      description:
        "Graduated from the Australian Centre for Education (ACE) General English Program with 'Pass with Distinction' honors.",
      tags: ["Pass with Distinction", "ACE / IDP"],
      image: "/certificate/ace_gep_distinction.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "cert-step-uiux",
      index: "08",
      type: "certificate",
      issuer: "IT Academy STEP",
      title: "UX/UI Design Short Course — Grade A Distinction",
      date: "Jun 2025",
      description:
        "Completed the 20-hour intensive UX/UI Design program at IT Academy STEP Institute Cambodia with Grade A distinction in research, Figma, and design systems.",
      tags: ["UX/UI Design", "Grade A"],
      image: "/certificate/step_uiux_certificate.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "cert-bacii",
      index: "09",
      type: "certificate",
      issuer: "MoEYS Cambodia",
      title: "National High School Baccalaureate (BacII) — 98.782%",
      date: "Nov 2023",
      description:
        "Science Track National Exam Grade B with 98.782 percentile score — Grade A in Mathematics and Physics; Grade B in English, Biology, and Chemistry.",
      tags: ["Math A · Physics A", "98.782 Percentile"],
      image: "/certificate/bacii_national_exam.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "cert-caribou",
      index: "10",
      type: "certificate",
      issuer: "Caribou Contests",
      title: "Caribou Mathematics Contest — Rank 21 / 396 (6 Rounds)",
      date: "2021 – 2023",
      description:
        "Competed across six rounds from Grade 9/10 through Grade 11/12 at New Generation School, Preah Sisowath High School, earning multiple Top 50% certificates and peaking at 21st of 396 and 42nd of 374.",
      tags: ["Mathematics", "6 Rounds · 21st / 396"],
      image: "/certificate/caribou_math_contest.webp",
      pdfUrl: null,
      verifyUrl: "https://cariboutests.com",
      featured: false,
    },
    {
      id: "award-egen",
      index: "11",
      type: "certificate",
      issuer: "Directorate General of Youth",
      title: "E-Gen Competition Program 2025 — Certificate of Participation",
      date: "Feb 2026",
      description:
        "Certificate of Participation from the Directorate General of Youth. I entered with a YOLOv8 and SORT sheep-sorting prototype.",
      tags: ["Participation", "Edge AI"],
      image: "/certificate/egen_competition_certificate.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "award-deans",
      index: "12",
      type: "award",
      issuer: "RUPP",
      title: "Dean's Honor List & Top 1% Cohort (GPA 3.93)",
      date: "2024 – Present",
      description:
        "Maintained a cumulative 3.93 / 4.00 GPA in Data Science & Engineering while mentoring peers in Python and databases.",
      tags: ["GPA 3.93", "Top 1%"],
      image: null,
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "award-ai-summit",
      index: "13",
      type: "award",
      issuer: "Cambodia AI Summit",
      title: "National AI & Data Innovation Challenge Finalist",
      date: "Nov 2025",
      description:
        "Selected as national finalist for designing a bilingual Khmer/English RAG assistant for customs tariff classification.",
      tags: ["Finalist", "Bilingual RAG"],
      image: "/project/rag_pic.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "award-moeys",
      index: "14",
      type: "award",
      issuer: "MoEYS Cambodia",
      title: "Youth Volunteer & STEM Research Commendation",
      date: "Feb 2026",
      description:
        "Recognized by the Ministry of Education for volunteer digital literacy instruction, online safety mentorship, and STEM research contributions.",
      tags: ["MoEYS", "Mentorship"],
      image: "/certificate/moeys_stem_research.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "award-silver-plate",
      index: "15",
      type: "award",
      issuer: "Preah Sisowath · NGS",
      title: "Academic Excellence Silver Award & Earth Science Research",
      date: "2021 – 2023",
      description:
        "Honored with the Preah Sisowath High School Academic Excellence Silver Plate for BacII Grade B alongside New Generation School scientific research participation.",
      tags: ["Silver Award", "STEM Research"],
      image: "/certificate/itc_silver_award.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
    {
      id: "cert-aspirations",
      index: "16",
      type: "certificate",
      issuer: "MoEYS Cambodia",
      title: '1st National Outstanding Student Competition ("Aspirations")',
      date: "Dec 2021",
      description:
        "Official Ministry of Education, Youth and Sport Certificate of Participation for representing New Generation School, Preah Sisowath High School in Cambodia's first national project-based learning competition.",
      tags: ["National Competition", "Project-Based Learning"],
      image: "/certificate/aspirations_moeys_2021.webp",
      pdfUrl: null,
      verifyUrl: null,
      featured: false,
    },
  ],
};

export const perspectivesData = [
  {
    id: "p1",
    pill: "Bilingual AI Precision",
    category: "GDCE Internship",
    quote:
      "Every retrieval pipeline is evaluated against official Khmer and English customs tariffs—because in public-sector AI, grounded accuracy matters more than flashy demos.",
    author: "Customs RAG Architecture",
    role: "FastAPI · Qdrant · Cross-Encoder Reranking",
    badge: "Verified Engineering Principle",
  },
  {
    id: "p2",
    pill: "Edge-Ready Performance",
    category: "E-Gen 2025",
    quote:
      "Building the sheep sorter taught me that a small, well-trained vision model can run next to the hardware it controls, without depending on the cloud.",
    author: "Smart Sheep Sorter",
    role: "YOLOv8 · SORT · E-Gen 2025",
    badge: "Competition Project",
  },
  {
    id: "p3",
    pill: "Empirical Rigor",
    category: "Final-Year Thesis",
    quote:
      "Instead of guessing which agent framework scales best, I benchmark custom orchestration runtimes head-to-head against LangGraph, AutoGen, and CrewAI on real workloads.",
    author: "Multi-Agent Orchestrator",
    role: "RUPP B.Sc. Thesis · GPA 3.93",
    badge: "Research Methodology",
  },
  {
    id: "p4",
    pill: "Clean & Intuitive UI/UX",
    category: "IT Academy STEP · Grade A",
    quote:
      "Great AI tools fail if people can't trust or navigate them. Pairing strong Python backends with formal UX/UI design turns complex models into effortless products.",
    author: "Human-Centered AI Design",
    role: "Figma · React · Design Systems",
    badge: "Grade A Distinction",
  },
  {
    id: "p5",
    pill: "Community & Mentorship",
    category: "MoEYS & GDG on Campus",
    quote:
      "Teaching digital literacy for MoEYS and co-facilitating GDG on Campus AI workshops keeps my engineering grounded in real human impact across Cambodia.",
    author: "Public Education & Dev Community",
    role: "Volunteer Teacher · Workshop Facilitator",
    badge: "National Commendation",
  },
];
