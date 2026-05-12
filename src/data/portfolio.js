export const profile = {
  name: "Hadia Arshad",
  title: "ASQAE & AI Engineer",
  tagline: "Quality Assurance · Data Science · AI Systems",
  bio: "Computer Science graduate from FCCU with hands-on experience in software quality assurance, data science, and AI-driven solutions. Currently working as an Associate Software Quality Assurance Engineer at Dubizzle Labs, building robust testing frameworks for real-world production systems. Passionate about bridging technical rigour with creative problem-solving.",
  location: "Lahore, Pakistan",
  email: "hadiaarshad6930@gmail.com",
  linkedin: "https://www.linkedin.com/in/hadia-arshad-00a754216",
  github: "https://github.com/hadiaarshad",         // UPDATE: add real GitHub URL
  resumeUrl: "/Hadia_Arshad_Resume.pdf",             // UPDATE: place PDF in /public folder
  profileImage: "/profile.jpg",                      // UPDATE: place image in /public folder
};

export const skills = [
  {
    category: "AI & Data Science",
    items: [
      { name: "Python", level: 85 },
      { name: "Machine Learning", level: 80 },
      { name: "Generative AI", level: 78 },
      { name: "Data Analysis", level: 82 },
      { name: "Microsoft Azure AI", level: 72 },
    ],
  },
  {
    category: "Quality Engineering",
    items: [
      { name: "Manual Testing", level: 90 },
      { name: "Test Automation", level: 80 },
      { name: "API Testing", level: 78 },
      { name: "Bug Tracking", level: 88 },
      { name: "Agile / Scrum", level: 85 },
    ],
  },
  {
    category: "Web & Dev",
    items: [
      { name: "Web Development", level: 75 },
      { name: "React", level: 68 },
      { name: "JavaScript", level: 72 },
      { name: "Git / GitHub", level: 82 },
      { name: "Linux / OS", level: 78 },
    ],
  },
  {
    category: "Soft Skills",
    items: [
      { name: "Public Speaking", level: 90 },
      { name: "Leadership", level: 88 },
      { name: "Problem Solving", level: 92 },
      { name: "Networking", level: 85 },
      { name: "Time Management", level: 87 },
    ],
  },
];

export const techStack = [
  "Python", "Machine Learning", "Generative AI",
  "Microsoft Azure", "React", "JavaScript",
  "REST APIs", "Postman", "Selenium",
  "Jira", "Linux", "Git", "SQL", "Data Science",
  "OpenAI", "LangChain", "Agile",
];

export const experiences = [
  {
    role: "Associate Software Quality Assurance Engineer",
    company: "Dubizzle Labs",
    period: "July 2025 – Present",
    duration: "11 months",
    location: "Lahore, Pakistan",
    type: "Full-Time",
    highlights: [
      "Design and execute comprehensive test plans for large-scale B2C and B2B web products used by millions of users across the MENA region.",
      "Identify, document, and track critical defects across functional, regression, and integration testing cycles.",
      "Collaborate with cross-functional agile squads — developers, PMs, and designers — to ship high-quality features on time.",
      "Contribute to improving QA processes and expanding test coverage across production pipelines.",
    ],
    color: "brand",
  },
  {
    role: "Data Science Intern",
    company: "10Pearls",
    period: "July 2025 – January 2026",
    duration: "7 months",
    location: "Lahore, Pakistan",
    type: "Internship",
    highlights: [
      "Applied machine learning techniques to real-world datasets, building predictive models and data pipelines.",
      "Worked with Python-based data science tools (pandas, scikit-learn, NumPy) to analyse patterns and deliver insights.",
      "Developed and iterated on AI-powered features as part of an agile product team.",
      "Contributed to model evaluation, performance benchmarking, and documentation.",
    ],
    color: "accent",
  },
  {
    role: "Campus Ambassador",
    company: "Devsinc",
    period: "February 2025 – June 2025",
    duration: "5 months",
    location: "Lahore, Pakistan",
    type: "Part-Time",
    highlights: [
      "Represented Devsinc at FCCU, driving student engagement with the tech industry and developer community.",
      "Organised and hosted on-campus tech events, workshops, and networking sessions.",
      "Built relationships between students and industry professionals, facilitating mentorship and internship opportunities.",
      "Developed strong public speaking, community management, and brand advocacy skills.",
    ],
    color: "purple",
  },
];

export const projects = [
  {
    title: "AI-Powered QA Test Suite",
    description:
      "Automated end-to-end testing framework leveraging AI to detect UI regressions and API inconsistencies across a large-scale marketplace platform.",
    tech: ["Python", "Selenium", "Pytest", "OpenAI API", "REST APIs"],
    impact: "Reduced manual regression time by ~40%, catching critical bugs before production releases.",
    status: "Professional",
    icon: "🤖",
  },
  {
    title: "Data Science Pipeline — 10Pearls",
    description:
      "Built a structured ML pipeline for data ingestion, preprocessing, feature engineering, and model training on business datasets.",
    tech: ["Python", "scikit-learn", "pandas", "NumPy", "Jupyter"],
    impact: "Delivered data-driven insights that shaped product decisions across two business verticals.",
    status: "Professional",
    icon: "📊",
  },
  {
    title: "Generative AI Research Tool",   // UPDATE: Replace with actual project
    description:
      "Developed an LLM-integrated tool for knowledge retrieval and summarisation using retrieval-augmented generation (RAG) architecture.",
    tech: ["Python", "LangChain", "OpenAI", "FAISS", "FastAPI"],
    impact: "Reduced research time for users by surfacing relevant information from large document corpora in seconds.",
    status: "Personal",
    icon: "🧠",
  },
  {
    title: "Web App — [Your Project Name]",  // UPDATE: Replace with actual project
    description:
      "A full-stack web application built with a modern React frontend and API-driven backend, focused on a specific user problem.",
    tech: ["React", "JavaScript", "REST API", "Tailwind CSS"],
    impact: "Shipped a working MVP demonstrating full-stack development and product thinking.",
    status: "Academic",
    icon: "🌐",
  },
];

export const certifications = [
  {
    title: "UI/UX Design",
    issuer: "Coursera / LinkedIn Learning",  // UPDATE: replace with actual issuer
    year: "2024",
    icon: "🎨",
  },
  {
    title: "Microsoft 365 Copilot",
    issuer: "Microsoft",
    year: "2024",
    icon: "💼",
  },
  {
    title: "Microsoft Azure Fundamentals: Cloud Concepts",
    issuer: "Microsoft",
    year: "2024",
    icon: "☁️",
  },
  {
    title: "Generative AI, Recruiting & Talent Acquisition",
    issuer: "LinkedIn Learning",
    year: "2024",
    icon: "🤖",
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  institution: "Forman Christian College (A Chartered University)",
  period: "2021 – 2025",
  location: "Lahore, Pakistan",
  highlights: [
    "Graduated with a strong foundation in algorithms, data structures, AI, operating systems, and software engineering.",
    "Actively involved in the campus tech community, participating in hackathons and tech events.",
    "Completed coursework in Machine Learning, Database Systems, Computer Networks, and Software Design Patterns.",
  ],
};

export const achievements = [
  {
    title: "Microsoft Azure Certified",
    description: "Earned the Microsoft Azure Fundamentals certification, validating cloud architecture and services knowledge.",
    icon: "☁️",
  },
  {
    title: "Generative AI Certified",
    description: "Completed a specialised certification in Generative AI applications across recruiting and talent acquisition workflows.",
    icon: "🎯",
  },
  {
    title: "Microsoft 365 Copilot Certified",
    description: "Certified in leveraging Microsoft Copilot for productivity, automation, and AI-assisted workflows.",
    icon: "⚡",
  },
  {
    title: "Devsinc Campus Ambassador",
    description: "Selected as one of the campus ambassadors for Devsinc, representing the brand and building the student tech community at FCCU.",
    icon: "🏆",
  },
  {
    title: "10Pearls Data Science Intern",
    description: "Secured a competitive data science internship at 10Pearls, working on production-grade ML solutions.",
    icon: "📈",
  },
  {
    title: "Dubizzle Labs ASQAE",
    description: "Joined Dubizzle Labs as an ASQAE, contributing to quality engineering for one of the largest marketplace platforms in MENA.",
    icon: "🚀",
  },
];
