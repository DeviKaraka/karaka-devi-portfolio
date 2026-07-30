// ─────────────────────────────────────────────────────────────────────────
// Central data source for the entire portfolio.
// Everything here is extracted from Karaka Devi's resume (Karaka_Devi_-_Resume.pdf)
// and lightly polished for tone/clarity. Update this file to keep the whole
// site in sync — every section reads from these objects.
// ─────────────────────────────────────────────────────────────────────────

export const personal = {
  name: "Karaka Devi",
  role: "Power Platform Developer & Data Analytics Enthusiast",
  roles: [
    "Power Platform Developer",
    "Data Analytics Enthusiast",
    "Aspiring Data Science Engineer",
    "Full-Stack Automation Builder",
  ],
  location: "Kakinada, Andhra Pradesh, India",
  phone: "+91-9912908791",
  email: "devikaraka9@gmail.com",
  linkedin: "https://linkedin.com/in/karakadevi",
  github: "https://github.com/DeviKaraka",
  leetcode: "https://leetcode.com/DeviKaraka", // placeholder — update with real handle/URL
  codechef: "https://www.codechef.com/users/DeviKaraka", // placeholder — update with real handle/URL
  hackerrank: "https://www.hackerrank.com/DeviKaraka", // placeholder — update with real handle/URL
  resumeFile: "/Karaka_Devi_Resume.pdf",
  headline:
    "B.Tech CSE (Data Science) student building business-grade apps and workflow automation on the Microsoft Power Platform — with a growing focus on data analytics and AI-driven decision-making.",
  summary:
    "I'm a Computer Science Engineering student specializing in Data Science, with hands-on, real-world experience shipping Power Apps, Power Automate flows, and SharePoint-backed systems during an internship and several independent projects. I enjoy turning manual, error-prone processes into clean, automated workflows, and I'm expanding that skill set into data analytics, business intelligence, and machine learning so I can build end-to-end, data-driven products.",
};

export const about = {
  bio: [
    "I'm Karaka Devi, a Computer Science Engineering (Data Science) undergraduate at Aditya College of Engineering and Technology, currently maintaining a CGPA of 8.27/10.0. My work lives at the intersection of low-code business automation and data-driven problem solving.",
    "Over the past year I've designed and shipped three end-to-end Power Platform applications — an exam management system, a fee-tracking workflow, and a newsletter distribution tool — each replacing a manual process with an automated, auditable one. During my internship at Technical Hub Private Limited, I extended that experience to real business data, building Power BI dashboards and SQL-backed reports that supported day-to-day decisions.",
    "I'm now deepening my foundation in data analytics, machine learning, and full-stack development so I can build complete, intelligent products rather than just the automation layer — while staying sharp on core CS fundamentals through consistent competitive programming practice.",
  ],
  objective:
    "To grow into a Software/Data/AI-ML Engineer role where I can combine my Power Platform and automation background with strong programming and data analytics skills to build reliable, data-driven products.",
  interests: [
    "Data Analytics & Business Intelligence",
    "Machine Learning",
    "Workflow Automation",
    "Low-Code / No-Code Development",
    "Competitive Programming",
    "Cloud & Databases",
  ],
  strengths: [
    {
      title: "Automation-First Thinking",
      detail: "Spotting manual, repetitive processes and redesigning them as reliable automated workflows.",
    },
    {
      title: "Fast Platform Adoption",
      detail: "Went from zero to two Microsoft Power Platform certifications (Associate + Expert) within a year.",
    },
    {
      title: "Data-Driven Communication",
      detail: "Translating raw SharePoint/Excel/SQL data into Power BI dashboards stakeholders actually use.",
    },
    {
      title: "Strong Problem-Solving Fundamentals",
      detail: "5★ SQL on HackerRank, all 500-rated CodeChef problems solved, 150+ LeetCode problems solved.",
    },
  ],
};

export type SkillGroup = {
  category: string;
  icon: string; // lucide-react icon name
  skills: { name: string; level: number }[]; // level 0-100
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: 80 },
      { name: "C", level: 75 },
      { name: "SQL", level: 90 },
    ],
  },
  {
    category: "Web Development",
    icon: "Globe",
    skills: [
      { name: "HTML", level: 80 },
      { name: "CSS", level: 75 },
    ],
  },
  {
    category: "Machine Learning",
    icon: "BrainCircuit",
    skills: [
      { name: "Machine Learning Fundamentals", level: 60 },
      { name: "Artificial Intelligence Concepts", level: 60 },
    ],
  },
  {
    category: "Data Science",
    icon: "LineChart",
    skills: [
      { name: "Power BI", level: 80 },
      { name: "Data Analytics", level: 75 },
    ],
  },
  {
    category: "Databases",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "Oracle SQL", level: 80 },
      { name: "SharePoint Lists", level: 85 },
    ],
  },
  {
    category: "Power Platform",
    icon: "Workflow",
    skills: [
      { name: "Power Apps", level: 90 },
      { name: "Power Automate", level: 90 },
      { name: "Power BI", level: 80 },
      { name: "SharePoint Online", level: 88 },
    ],
  },
  {
    category: "Tools",
    icon: "Wrench",
    skills: [
      { name: "Microsoft 365", level: 85 },
      { name: "Outlook", level: 80 },
      { name: "Excel", level: 85 },
      { name: "VS Code", level: 85 },
    ],
  },
  {
    category: "Version Control",
    icon: "GitBranch",
    skills: [
      { name: "Git", level: 80 },
      { name: "GitHub", level: 82 },
    ],
  },
  {
    category: "Soft Skills",
    icon: "Users",
    skills: [
      { name: "Collaboration", level: 88 },
      { name: "Problem Solving", level: 90 },
      { name: "Communication", level: 82 },
      { name: "Ownership", level: 85 },
    ],
  },
];

export const experience = [
  {
    role: "Full Stack Data Specialist Intern",
    company: "Technical Hub Private Limited",
    location: "Surampalem, India",
    duration: "May 2025 – June 2025",
    responsibilities: [
      "Developed business applications using SharePoint Online and the Microsoft Power Platform.",
      "Automated business workflows with Power Automate to improve process efficiency.",
      "Built interactive Power BI dashboards and reports by analyzing data from SharePoint Lists and Excel to support business insights and decision-making.",
      "Collaborated with team members using Microsoft 365, SQL, Excel, GitHub, and VS Code to develop, test, and deploy automation solutions.",
    ],
    technologies: ["SharePoint Online", "Power Automate", "Power BI", "SQL", "Excel", "Microsoft 365", "GitHub", "VS Code"],
    achievements: [
      "Delivered working business applications and dashboards within a two-month internship window.",
      "Directly supported data-driven decision-making through self-built Power BI reporting.",
    ],
  },
];

export const projects = [
  {
    title: "ExamVault",
    tagline: "Centralized exam management platform built on Power Apps",
    description:
      "A centralized exam management application supporting MCQ, coding, and language-based assessments end-to-end, from question delivery to approvals and results tracking.",
    problem:
      "Exam creation, approvals, and result tracking were handled manually across spreadsheets and email, making the process slow and error-prone for both staff and students.",
    features: [
      "Support for MCQ, coding, and language assessments in one app",
      "Automated approval workflows for exam publishing",
      "Real-time notifications for status changes",
      "Secure, centralized data storage via SharePoint Lists",
    ],
    technologies: ["Power Apps", "Power Automate", "SharePoint Online"],
    challenges:
      "Modeling three very different assessment types (MCQ, coding, language) inside a single consistent data structure and UI.",
    solution:
      "Designed a flexible SharePoint List schema and reusable Power Apps components that adapt their layout per assessment type, with Power Automate handling every approval and notification step.",
    outcome:
      "Replaced a manual, email-driven exam process with a single automated system, reducing coordination overhead for staff and giving students a consistent assessment experience.",
    github: "https://github.com/DeviKaraka", // placeholder — link to the specific repo
    demo: null,
    image: "placeholder",
  },
  {
    title: "Student Fee Tracker",
    tagline: "Automated fee tracking and reminders across SharePoint, Excel, and Outlook",
    description:
      "An automated fee-tracking system that keeps payment status, reminders, and approvals in sync across SharePoint, Excel, and Outlook without manual follow-up.",
    problem:
      "Tracking student fee payments and overdue balances manually made it easy to miss due dates and left mentors chasing extension requests over email.",
    features: [
      "Scheduled payment reminders and overdue notifications",
      "Mentor approval workflow for fee extension requests",
      "Centralized payment status tracking",
      "Automated email notifications via Outlook",
    ],
    technologies: ["SharePoint", "Power Automate", "Excel", "Outlook"],
    challenges:
      "Coordinating multi-step approval logic (student request → mentor review → confirmation) reliably inside a no-code workflow tool.",
    solution:
      "Built a Power Automate flow with conditional branching and approval steps tied to a SharePoint-backed fee register, with Excel used for historical reporting.",
    outcome:
      "Reduced manual follow-up effort and improved on-time payment tracking through automated reminders and a clear, auditable extension-request process.",
    github: "https://github.com/DeviKaraka", // placeholder — link to the specific repo
    demo: null,
    image: "placeholder",
  },
  {
    title: "Newsletter Distribution System",
    tagline: "Automated internal newsletter delivery on SharePoint and Outlook",
    description:
      "An automated newsletter distribution system that manages recipient lists and delivers scheduled emails without manual sending.",
    problem:
      "Internal newsletters were compiled and sent manually, which was time-consuming and made recipient-list management difficult to maintain.",
    features: [
      "Automated recipient list management",
      "Scheduled email delivery via Outlook",
      "Delivery tracking for sent newsletters",
    ],
    technologies: ["SharePoint Online", "Power Automate", "Outlook"],
    challenges: "Keeping the recipient list accurate over time as people joined or left distribution groups.",
    solution:
      "Connected a SharePoint list as the single source of truth for recipients and triggered Power Automate flows on a schedule to compile and send newsletters automatically.",
    outcome: "Cut manual effort for internal communication and made newsletter delivery consistent and trackable.",
    github: "https://github.com/DeviKaraka", // placeholder — link to the specific repo
    demo: null,
    image: "placeholder",
  },
];

export const certifications = [
  {
    name: "Power Platform Solution Architect Expert",
    issuer: "Microsoft",
    year: "2026",
    link: null,
  },
  {
    name: "Power Platform Solution Developer Associate",
    issuer: "Microsoft",
    year: "2026",
    link: null,
  },
  {
    name: "Career Launchpad – Data Analytics",
    issuer: "Google Cloud",
    year: "2025",
    link: null,
  },
  {
    name: "Java Certified Foundations Associate",
    issuer: "Oracle",
    year: "2024",
    link: null,
  },
  {
    name: "Python Programming Certification",
    issuer: "Cisco",
    year: "2024",
    link: null,
  },
  {
    name: "C Programming Certification",
    issuer: "Cisco",
    year: "2024",
    link: null,
  },
];

export const achievements = [
  {
    title: "5★ SQL Rating",
    detail: "Achieved a 5-star rating in SQL on HackerRank.",
    icon: "Star",
  },
  {
    title: "500-Rated CodeChef Problems",
    detail: "Solved all problems rated 500 difficulty on CodeChef.",
    icon: "Trophy",
  },
  {
    title: "150+ LeetCode Problems",
    detail: "Solved 150+ coding problems on LeetCode across data structures & algorithms.",
    icon: "Code",
  },
  {
    title: "Dual Microsoft Certifications",
    detail: "Earned both the Power Platform Solution Developer Associate and Solution Architect Expert certifications.",
    icon: "Award",
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science Engineering — Data Science",
    institution: "Aditya College of Engineering and Technology",
    location: "Surampalem, India",
    duration: "2023 – 2027",
    detail: "Current CGPA: 8.27 / 10.0",
    coursework: ["Database Management Systems", "Artificial Intelligence", "Machine Learning", "Operating Systems"],
  },
  {
    degree: "Intermediate — Mathematics, Physics, Chemistry (MPC)",
    institution: "Vijetha Junior College",
    location: "Rowthulapudi, India",
    duration: "2021 – 2023",
    detail: "Percentage: 95.1%",
    coursework: [],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Z.P. High School",
    location: "Rowthulapudi, India",
    duration: "2020 – 2021",
    detail: "Percentage: 96.17%",
    coursework: [],
  },
];

export const codingProfiles = [
  {
    platform: "GitHub",
    handle: "DeviKaraka",
    url: personal.github,
    icon: "Github",
    stat: "Project repositories & source code",
  },
  {
    platform: "LeetCode",
    handle: "DeviKaraka", // placeholder — confirm handle
    url: personal.leetcode,
    icon: "Code2",
    stat: "150+ problems solved",
  },
  {
    platform: "CodeChef",
    handle: "DeviKaraka", // placeholder — confirm handle
    url: personal.codechef,
    icon: "ChefHat",
    stat: "All 500-rated problems solved",
  },
  {
    platform: "HackerRank",
    handle: "DeviKaraka", // placeholder — confirm handle
    url: personal.hackerrank,
    icon: "Terminal",
    stat: "5★ rating in SQL",
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Coding Profiles", href: "#coding-profiles" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
