/* ============================================================
   All portfolio content lives here. Edit this file to update
   projects, skills, experience and achievements.
   ============================================================ */
const DATA = {
  links: {
    email: "pranavkapratwar106@gmail.com",
    linkedin: "https://www.linkedin.com/in/pranav-kapratwar-10j2005",
    github: "https://github.com/Pranavkapratwar10"
  },

  roles: [
    "AI & Machine Learning Engineer",
    "Generative AI & RAG Builder",
    "NLP & Deep Learning Enthusiast",
    "Model Deployment Specialist"
  ],

  ticker: [
    "LIVE: Anomaly detection 89.5% F1-score",
    "Power prediction R² = 0.93",
    "RAG application RAGAS 0.87",
    "Top 100 nationally, Amazon ML Challenge 2025",
    "Runner-up, Technovation 1.0",
    "Kaggle dataset: 15,000+ views, 3,500+ downloads",
    "170+ LeetCode problems solved",
    "CGPA 8.2 / 10"
  ],

  /* ---------- INNINGS (internship) ---------- */
  experience: {
    role: "Machine Learning Intern",
    company: "HrimTron Energy Systems Pvt. Ltd.",
    place: "Pune, India",
    period: "January 2026 – June 2026",
    rows: [
      {
        task: "Data Pipelines",
        tools: "PySpark · ETL",
        result: "Clean data",
        metric: null,
        text: "Developed PySpark-based ETL pipelines to clean, transform and prepare industrial sensor data, addressing inconsistent and fragmented datasets across ERS-55 and ERS-325 systems."
      },
      {
        task: "Anomaly Detection",
        tools: "LSTM Autoencoder",
        result: "F1-score",
        metric: "89.5%",
        text: "Implemented an LSTM Autoencoder to identify unusual sensor behaviour and potential operational issues, achieving 90% precision, 89% recall and an 89.5% F1-score."
      },
      {
        task: "Power Prediction",
        tools: "LightGBM · BentoML",
        result: "R² score",
        metric: "0.93",
        text: "Built a LightGBM regression model to predict future electrical power output (R² = 0.93) and deployed the model using BentoML for model serving."
      },
      {
        task: "Document Intelligence",
        tools: "RAG · LangChain · FAISS · OCR",
        result: "RAGAS",
        metric: "0.87",
        text: "Developed a RAG application using LangChain, FAISS, Ollama, Llama 3.3 70B and OpenAI multilingual embeddings, integrating document scanning and OCR for technical document processing and information retrieval; achieved an overall RAGAS score of 0.87."
      },
      {
        task: "Dashboards",
        tools: "Power BI",
        result: "Insights",
        metric: null,
        text: "Created Power BI dashboards to visualize sensor trends and operational performance, converting cleaned industrial data into actionable insights."
      }
    ]
  },

  /* ---------- HIGHLIGHTS (projects) ---------- */
  projects: [
    {
      id: "newsmania",
      title: "NewsMania",
      badge: "Featured",
      tagline: "AI-powered news platform that helps you understand the news, not just read it.",
      cats: ["genai", "nlp", "web"],
      summary: "An AI-powered news aggregation platform that helps users discover and understand current events through multiple news sources and intelligent content analysis.",
      description: [
        "NewsMania uses React, Vite, Tailwind CSS, Firebase, NewsAPI and Google Gemini to provide AI-generated article summaries, key point extraction, sentiment analysis and impact assessment. Users can explore trending news, filter articles by category, save bookmarks, maintain reading lists and take part in community discussions.",
        "Firebase Authentication supports Google, GitHub and Email/Password login, while Firestore stores user profiles, bookmarks, comments and preferences. Multilingual support for 10+ languages is built with i18next, and the interface is responsive for mobile and desktop."
      ],
      features: [
        "Multi-source news aggregation with trusted-source prioritization",
        "AI-powered article summaries and sentiment analysis",
        "Trending news and personalized news feeds",
        "Community discussion forum with real-time updates",
        "Bookmark and reading list management",
        "Multi-language support (10+ languages)",
        "Firebase-based authentication and cloud database"
      ],
      stack: ["React.js", "Vite", "JavaScript", "Tailwind CSS", "Firebase", "Firestore", "Google Gemini API", "NewsAPI", "i18next", "Framer Motion"],
      code: "https://github.com/Pranavkapratwar10/AI_NEWSMANIA",
      live: "https://ai-newsmania1.onrender.com/",
      stats: [["Languages", "10+"], ["Logins", "3"], ["AI tasks", "4"]]
    },
    {
      id: "studybot",
      title: "StudyBot",
      badge: "RAG",
      tagline: "Upload your notes, ask in plain language, get answers from your own material.",
      cats: ["genai"],
      summary: "An AI-powered RAG study assistant that answers questions from uploaded study material and helps students prepare for exams.",
      description: [
        "Built an end-to-end document Q&A pipeline supporting PDF, DOCX and TXT files using recursive text chunking, dense embeddings and ChromaDB semantic search. A Groq LLM writes each answer from the most relevant chunks.",
        "Engineered multi-mode exam preparation workflows with automated MCQ generation and scoring, adaptive quizzes and persistent chat history, backed by user authentication."
      ],
      features: [
        "Supports PDF, DOCX and TXT uploads",
        "Chunking, embeddings and ChromaDB semantic search",
        "Study modes: Viva, MCQs, Short Answers, Long Answers, Revision Notes",
        "User registration, login and saved chat history",
        "Admin panel for user statistics and API settings"
      ],
      stack: ["Python", "LangChain", "ChromaDB", "Sentence Transformers", "Groq LLM API", "Streamlit"],
      code: "https://github.com/Pranavkapratwar10/studybot",
      live: "https://studybot-ydptj5rbztmkqhork65ecm.streamlit.app",
      stats: [["File types", "3"], ["Study modes", "5"], ["Login", "Secure"]]
    },
    {
      id: "feedback",
      title: "Student Feedback Analyzer",
      badge: "NLP",
      tagline: "Turns piles of written feedback into clear insights and alerts.",
      cats: ["nlp", "genai"],
      summary: "An NLP pipeline that reads student feedback, works out how students feel and what they talk about, and flags what needs attention.",
      description: [
        "Built a dual-stage NLP pipeline combining DistilBERT for sentiment analysis and BART for zero-shot topic categorization of unstructured student feedback.",
        "Integrated the Gemini API to synthesize actionable improvement recommendations, with automated administrative alerts for critical feedback clusters."
      ],
      features: [
        "Sentiment analysis: positive, negative or neutral",
        "Zero-shot topic categorization with no labelled data needed",
        "AI-written improvement suggestions and summaries",
        "Alerts that flag critical feedback for administrators"
      ],
      stack: ["Python", "NLP", "Transformers", "DistilBERT", "BART", "Gemini API", "Pandas"],
      code: "https://github.com/Pranavkapratwar10/my-project_student_feedback_analyer",
      live: "https://feedback-nlp-engine-frontend.onrender.com/",
      stats: [["Stages", "2"], ["Models", "3"], ["Alerts", "Auto"]]
    },
    {
      id: "talenttrack",
      title: "TalentTrack",
      badge: "LLM",
      tagline: "Helps recruiters shortlist faster by scoring resumes against the job.",
      cats: ["genai", "web"],
      summary: "A full-stack applicant tracking system with AI resume parsing and rubric-based candidate scoring.",
      description: [
        "Developed a full-stack applicant tracking system using PyMuPDF for structured resume parsing and Llama 3.3 70B for rubric-based candidate scoring against job descriptions.",
        "Automated the end-to-end hiring pipeline from job posting to candidate shortlisting, with automated email notifications and a recruiter analytics dashboard."
      ],
      features: [
        "Structured resume parsing from PDFs",
        "LLM scoring against job requirements",
        "Job posting to shortlisting workflow",
        "Automated email notifications",
        "Recruiter analytics dashboard"
      ],
      stack: ["Python", "Flask", "SQLAlchemy", "PyMuPDF", "Groq", "Llama 3.3 70B"],
      code: "https://github.com/Pranavkapratwar10/Talentrack1",
      live: "https://talentrack10.onrender.com/",
      stats: [["Model", "70B"], ["Flow", "Full"], ["Mail", "Auto"]]
    },
    {
      id: "industrial",
      title: "Industrial Sensor AI",
      badge: "Internship",
      tagline: "Anomaly detection and power prediction on real industrial sensor data.",
      cats: ["ml"],
      summary: "Company project at HrimTron Energy Systems covering data pipelines, anomaly detection, power prediction and document intelligence.",
      description: [
        "Worked on industrial sensor data from ERS-55 and ERS-325 systems. Built PySpark ETL pipelines, an LSTM Autoencoder for anomaly detection and a LightGBM model for power prediction, served with BentoML.",
        "Also built a RAG application for technical documents with OCR, and Power BI dashboards for sensor trends."
      ],
      features: [
        "LSTM Autoencoder: 90% precision, 89% recall, 89.5% F1",
        "LightGBM power prediction: R² = 0.93",
        "RAG for technical documents: RAGAS 0.87",
        "Model serving with BentoML"
      ],
      stack: ["PySpark", "LSTM Autoencoder", "LightGBM", "BentoML", "LangChain", "FAISS", "Ollama", "Power BI"],
      code: null,
      live: null,
      stats: [["F1", "89.5%"], ["R²", "0.93"], ["RAGAS", "0.87"]]
    }
  ],

  /* ---------- STANDS (skills) ---------- */
  stands: [
    { short: "ML", name: "Machine Learning Stand", star: "LightGBM", color: "#e63946",
      tag: "Where the models get trained.",
      skills: ["Scikit-learn", "XGBoost", "LightGBM", "Predictive Modelling", "Anomaly Detection", "Feature Engineering"] },
    { short: "DL·NLP", name: "Deep Learning & NLP End", star: "LSTM Autoencoders", color: "#f4a261",
      tag: "Sequences, language and neural nets.",
      skills: ["TensorFlow", "Keras", "PyTorch", "LSTM Autoencoders", "Transformers", "NLP"] },
    { short: "GenAI", name: "GenAI Members' Stand", star: "LangChain", color: "#9b5de5",
      tag: "LLMs, retrieval and prompts.",
      skills: ["LLMs", "RAG", "LangChain", "LangGraph", "Ollama", "Groq API", "Gemini API", "OpenAI Embeddings", "Prompt Engineering"] },
    { short: "DocAI", name: "Document AI Terrace", star: "FAISS", color: "#00b4d8",
      tag: "Reading documents and searching vectors.",
      skills: ["OCR", "FAISS", "ChromaDB", "Vector Databases"] },
    { short: "Data", name: "Data Engineering Gallery", star: "PySpark", color: "#2a9d8f",
      tag: "Cleaning, moving and showing data.",
      skills: ["PySpark", "Pandas", "ETL", "Exploratory Data Analysis", "Power BI"] },
    { short: "MLOps", name: "Deployment Pavilion", star: "BentoML", color: "#f5c542",
      tag: "Taking models to production.",
      skills: ["BentoML", "FastAPI", "Flask", "REST APIs", "Streamlit"] },
    { short: "Web", name: "Full-Stack Web Enclosure", star: "React.js", color: "#4cc9f0",
      tag: "Apps people can actually use.",
      skills: ["React.js", "Vite", "JavaScript", "Tailwind CSS", "Framer Motion", "Firebase", "Firestore", "i18next", "NewsAPI"] },
    { short: "Code", name: "Programming Press Box", star: "Python", color: "#52b788",
      tag: "The languages I think in.",
      skills: ["Python", "SQL", "JavaScript"] },
    { short: "CS", name: "Core CS Foundation Stand", star: "DSA", color: "#ff6b6b",
      tag: "The fundamentals behind everything.",
      skills: ["Data Structures & Algorithms", "OOP", "Git", "GitHub"] }
  ],

  /* ---------- TROPHY CABINET ---------- */
  trophies: [
    { icon: "🥇", title: "Amazon ML Challenge 2025", big: "Top 100", sub: "National rank", count: null },
    { icon: "🥈", title: "Technovation 1.0", big: "Runner-up", sub: "Among 100+ participating teams", count: null },
    { icon: "📊", title: "Kaggle Dataset", big: "15,000+", sub: "Views, and 3,500+ downloads", count: 15000, suffix: "+" },
    { icon: "💻", title: "LeetCode", big: "170+", sub: "Problems solved", count: 170, suffix: "+" }
  ],

  /* ---------- CAREER STATS ---------- */
  education: [
    { year: "2023 – 2027", level: "B.Tech, Computer Science & Engineering (Data Science)", place: "Kolhapur Institute of Technology's College of Engineering (Autonomous), Kolhapur", score: "CGPA 8.2/10", note: "Expected 2027" },
    { year: "2023", level: "Higher Secondary Certificate (HSC), Class XII", place: "Shahu Maharaj College, Loha · Maharashtra State Board", score: "71.5%", note: "" },
    { year: "2021", level: "Secondary School Certificate (SSC), Class X", place: "Nalge High School, Loha · Maharashtra State Board", score: "92.2%", note: "" }
  ],
  certs: [
    { name: "Complete Data Science, Machine Learning, Deep Learning & NLP Bootcamp", year: "2026" },
    { name: "100 Days of Code: Python Pro Bootcamp", year: "2024 – 2025" }
  ]
};
