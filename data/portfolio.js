export const profile = {
  name: "Dwi Pratiwi Aprilya Wahid",
  shortName: "Dwi Pratiwi",
  role: "IT Developer | Software Development",
  location: "Kendari, Indonesia",
  email: "dwi.prty3@gmail.com",
  whatsapp: "6285257108399",
  github: "https://github.com/dwipratiwiy",
  linkedin: "", // Add your LinkedIn profile URL here when ready.
  availability: "Open to opportunities",
  gpa: "3.99 / 4.00",
  summary:
    "Informatics Engineering graduate from Halu Oleo University with hands-on experience across multiple phases of the Software Development Life Cycle (SDLC). Independently developed, tested, and deployed two web-based applications at Statistics Indonesia (BPS), supporting 45 employees and 15 internship participants. Skilled in backend development, RESTful APIs, database management, software testing, and application deployment.",
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    number: "01",
    name: "SAKU",
    category: "AI / NLP",
    subtitle: "AI-Based Shrimp Farming Virtual Assistant",
    description:
      "An AI-powered virtual assistant designed to help vannamei shrimp farmers access structured farming guidance through natural-language questions.",
    highlights: [
      "Classifies user queries across six intent categories.",
      "Combines SBERT and IndoBERT for intent understanding and information retrieval.",
      "Built backend services and structured knowledge retrieval with FastAPI and PostgreSQL.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SBERT", "IndoBERT", "Docker"],
    metric: "95%",
    metricLabel: "Intent classification accuracy",
    visual: "saku",
    link: "https://github.com/dwipratiwiy/saku-chatbot",
    linkLabel: "View GitHub repository",
    kind: "github",
  },
  {
    number: "02",
    name: "SIMPEL",
    category: "WEB APPLICATION",
    subtitle: "Web-Based Overtime Management System",
    description:
      "An internal BPS application that streamlines overtime requests, team-leader approvals, activity reporting, and administrative documentation.",
    highlights: [
      "Implemented an overtime submission and approval workflow.",
      "Created a monthly calendar dashboard for monitoring team schedules.",
      "Added PDF export for approved overtime requests and reporting.",
    ],
    stack: ["PHP", "Laravel", "JavaScript", "Blade", "PostgreSQL", "Docker"],
    metric: "45",
    metricLabel: "Employees supported",
    visual: "simpel",
    kind: "website",
    link: "https://sikenari.web.id/simpel",
    linkLabel: "View Website",
  },
  {
    number: "03",
    name: "Absensi MagangHub",
    category: "WEB APPLICATION",
    subtitle: "Internship Attendance Management System",
    description:
      "An internal BPS attendance platform for internship participants, combining location-based validation with facial registration and recognition.",
    highlights: [
      "Implemented configurable GPS locations and attendance radius for off-site activities.",
      "Integrated facial registration and face recognition for identity verification.",
      "Developed RESTful APIs and an admin interface with attendance history and Excel reporting.",
    ],
    stack: ["Python", "FastAPI", "React", "JavaScript", "PostgreSQL", "Docker"],
    metric: "15",
    metricLabel: "Internship participants supported",
    visual: "attendance",
    kind: "website",
    link: "https://sikenari.web.id/absensi_maganghub/dist/",
    linkLabel: "View Website",
  },
  {
    number: "04",
    name: "NutriCheck",
    category: "MACHINE LEARNING",
    subtitle: "Food Recognition & Nutrition Tracking",
    description:
      "A capstone mobile application that recognizes food images and supports nutritional tracking. Led a six-member team during Bangkit Academy 2024.",
    highlights: [
      "Developed a food classification model using TensorFlow and MobileNetV2.",
      "Achieved 82% validation accuracy.",
      "Contributed as Capstone Project Leader for a six-member team.",
    ],
    stack: ["Python", "TensorFlow", "MobileNetV2", "Computer Vision"],
    metric: "82%",
    metricLabel: "Validation accuracy",
    visual: "nutricheck",
    link: "https://github.com/NutriCheck-apk",
    linkLabel: "View GitHub repository",
    kind: "github",
  },
];

export const experience = [
  {
    period: "Aug 2026 — Present",
    role: "Computer Systems Assistant Intern",
    organization: "Statistics Indonesia (BPS) — Kendari City",
    details: [
      "Independently developed, tested, and deployed SIMPEL and Absensi MagangHub, translating business requirements into application features and functional workflows.",
      "Built backend services and RESTful APIs using Laravel, PHP, Python, and FastAPI.",
      "Implemented role-based access control (RBAC) with custom Laravel middleware.",
      "Configured Docker-based environments and PostgreSQL services; performed functional, black-box, and UAT testing.",
      "Deployed applications through DomaiNesia hosting and handled maintenance and troubleshooting.",
    ],
    tags: ["Laravel", "React", "FastAPI", "PostgreSQL", "Docker", "Deployment"],
  },
  {
    period: "May 2025 — Jul 2025",
    role: "Teaching Assistant — Data Structures",
    organization: "Department of Informatics, Halu Oleo University",
    details: [
      "Facilitated weekly laboratory sessions for approximately 130 undergraduate students across multiple classes.",
      "Guided Python implementations of lists, stacks, queues, and binary trees.",
      "Assisted with debugging and evaluated practical assignments.",
    ],
    tags: ["Python", "Data Structures", "Mentoring"],
  },
  {
    period: "Jan 2025 — Feb 2025",
    role: "Data Processing Intern",
    organization: "Statistics Indonesia (BPS) — Southeast Sulawesi Province",
    details: [
      "Processed and validated statistical datasets to support internal reporting and official statistical publications.",
      "Identified duplicate entries and data inconsistencies.",
      "Organized datasets using Microsoft Excel for reporting and publication preparation.",
    ],
    tags: ["Microsoft Excel", "Data Validation", "Data Cleaning"],
  },
];

export const education = {
  period: "Aug 2022 — Jul 2026",
  degree: "Bachelor of Informatics Engineering",
  institution: "Halu Oleo University",
  gpa: "3.99 / 4.00",
};

export const training = {
  period: "Sep 2024 — Dec 2024",
  name: "Bangkit Academy 2024",
  role: "Machine Learning Cohort & Capstone Project Leader",
  organizers: "Google, GoTo, and Traveloka",
  description:
    "Completed intensive training in Python, machine learning, deep learning, computer vision, and natural language processing. Led a six-member team to develop NutriCheck.",
};

export const skillGroups = [
  {
    title: "Programming Languages",
    items: ["PHP", "JavaScript", "Python", "SQL"],
  },
  {
    title: "Frameworks & Web Technologies",
    items: ["Laravel", "FastAPI", "React", "HTML", "CSS", "Blade"],
  },
  {
    title: "Database Management",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    title: "API & Application Security",
    items: ["RESTful API", "API Integration", "RBAC", "Authentication", "Authorization"],
  },
  {
    title: "Software Engineering & Testing",
    items: ["SDLC", "Debugging", "Troubleshooting", "Functional Testing", "Black-box Testing", "UAT"],
  },
  {
    title: "Tools & System Design",
    items: ["Git", "Docker", "Docker Compose", "FileZilla", "Figma", "Draw.io", "Visual Paradigm", "UML", "Flowchart", "ERD"],
  },
];

export const certificates = [
  {
    "name": "Machine Learning Cohort",
    "issuer": "Bangkit Academy",
    "date": "2024",
    "image": "/certificates/sertifikat6.jpg",
    "pdf": "/certificates/sertifikat6.pdf"
  },
  {
    "name": "Dev Certification for Machine Learning with TensorFlow",
    "issuer": "DCML",
    "date": "2025",
    "image": "/certificates/sertifikat8.jpg",
    "pdf": "/certificates/sertifikat8.pdf"
  },
  {
    "name": "Machine Learning Specialization",
    "issuer": "DeepLearning.AI & Stanford Online",
    "date": "2024",
    "image": "/certificates/sertifikat5.jpg",
    "pdf": "/certificates/sertifikat5.pdf"
  },
  {
    "name": "Using Python to Interact with the Operating System",
    "issuer": "Google",
    "date": "2024",
    "image": "/certificates/sertifikat4.jpg",
    "pdf": "/certificates/sertifikat4.pdf"
  },
  {
    "name": "Belajar Analisis Data dengan Python",
    "issuer": "Dicoding Indonesia",
    "date": "2024",
    "image": "/certificates/sertifikat7.jpg",
    "pdf": "/certificates/sertifikat7.pdf"
  },
  {
    "name": "Device-based Models with TensorFlow Lite",
    "issuer": "DeepLearning.AI",
    "date": "2024",
    "image": "/certificates/sertifikat3.jpg",
    "pdf": "/certificates/sertifikat3.pdf"
  },
  {
    "name": "Generative AI for Everyone",
    "issuer": "DeepLearning.AI",
    "date": "2024",
    "image": "/certificates/sertifikat9.jpg",
    "pdf": "/certificates/sertifikat9.pdf"
  },
  {
    "name": "Looker Data Studio",
    "issuer": "MySkill",
    "date": "2023",
    "image": "/certificates/sertifikat10.jpg",
    "pdf": "/certificates/sertifikat10.pdf"
  },
  {
    "name": "First Place \u00b7 National Scientific Writing Competition",
    "issuer": "Universitas Halu Oleo",
    "date": "2023",
    "image": "/certificates/sertifikat1.jpg",
    "pdf": "/certificates/sertifikat1.pdf"
  }
];
