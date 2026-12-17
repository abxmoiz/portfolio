export interface TechCategory {
  id: string;
  label: string;
  hideIcons?: boolean;
  items: { name: string; tag: string; iconKey: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  industry: string;
  current?: boolean;
  summary: string;
  metrics: { label: string; value: string }[];
  tech: { name: string; iconKey: string }[];
  highlights: string[];
  caseStudyHref?: string;
  repoUrl?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  distinction: string;
  summary: string;
  tech: { name: string; iconKey: string }[];
  highlights: string[];
}

export interface CvDocument {
  id: string;
  title: string;
  language: string;
  focus: string;
  updated: string;
  summary: string;
  pdfPath: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  credentialUrl?: string;
  focus: string;
  iconKey: string;
}

export const PROFILE = {
  name: "Abdul Moiz",
  handle: "abxmoiz",
  headline: "Software Engineer | QA & Automation Specialist",
  status: "Working Student @ Premergency",
  location: "Bonn, Germany",
  bio: "Master's student in Computer Science at the University of Bonn with 3+ years of experience across software testing, QA automation and full-stack development. At Premergency I ship React / TypeScript interfaces, Spring Boot APIs and PostGIS-backed map features, and I keep them honest with Playwright and Selenium end-to-end suites.",
  githubUrl: "https://github.com/abxmoiz",
  linkedinUrl: "https://linkedin.com/in/abxmoiz",
  email: "abxmoiz.work@gmail.com",
  // Intentionally blank: a public phone number invites spam. Set it to show a phone row in the contact modal.
  phone: "",
  languages: ["English (Fluent)", "German (B1, in progress)"],
};

export const MARQUEE_ROW_1: { name: string; iconKey: string }[] = [
  { name: "React", iconKey: "react" },
  { name: "TypeScript", iconKey: "typescript" },
  { name: "Java / Spring Boot", iconKey: "java" },
  { name: "PostgreSQL", iconKey: "postgresql" },
  { name: "PostGIS", iconKey: "postgis" },
  { name: "Tailwind CSS", iconKey: "tailwind" },
  { name: "Python", iconKey: "python" },
  { name: "deck.gl", iconKey: "deckgl" },
];

export const MARQUEE_ROW_2: { name: string; iconKey: string }[] = [
  { name: "Playwright", iconKey: "playwright" },
  { name: "Selenium", iconKey: "selenium" },
  { name: "Cypress", iconKey: "cypress" },
  { name: "Postman", iconKey: "postman" },
  { name: "Docker", iconKey: "docker" },
  { name: "GitHub Actions", iconKey: "github" },
  { name: "JIRA", iconKey: "jira" },
  { name: "Kubernetes", iconKey: "kubernetes" },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React & TypeScript", tag: "Production UIs", iconKey: "react" },
      { name: "Tailwind CSS", tag: "Design Systems", iconKey: "tailwind" },
      { name: "TanStack Table / Query", tag: "Data-Heavy Views", iconKey: "tanstack" },
      { name: "Redux Toolkit & RTK Query", tag: "State & Fetching", iconKey: "redux" },
      { name: "Recharts & React Flow", tag: "Dataviz", iconKey: "recharts" },
      { name: "Mapbox GL & deck.gl", tag: "Interactive Maps", iconKey: "mapbox" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    items: [
      { name: "Java & Spring Boot", tag: "REST APIs", iconKey: "spring" },
      { name: "PostgreSQL & SQL", tag: "Analytics Queries", iconKey: "postgresql" },
      { name: "PostGIS", tag: "Spatial Queries", iconKey: "postgis" },
      { name: "Flyway", tag: "DB Migrations", iconKey: "flyway" },
      { name: "Python & pandas", tag: "ETL & Scripts", iconKey: "python" },
      { name: "Firebase & MQTT", tag: "Realtime / IoT", iconKey: "firebase" },
    ],
  },
  {
    id: "qa",
    label: "Test Automation & QA",
    items: [
      { name: "Playwright", tag: "E2E Automation", iconKey: "playwright" },
      { name: "Selenium", tag: "Page Object Model", iconKey: "selenium" },
      { name: "Cypress", tag: "Web Testing", iconKey: "cypress" },
      { name: "Postman & pytest", tag: "API Testing", iconKey: "postman" },
      { name: "Functional & Regression", tag: "STLC", iconKey: "qa" },
      { name: "JIRA", tag: "Defect Tracking", iconKey: "jira" },
    ],
  },
  {
    id: "devops",
    label: "Platform & Tooling",
    items: [
      { name: "Docker", tag: "Containers", iconKey: "docker" },
      { name: "Kubernetes & Helm", tag: "Multi-Tenant Deploys", iconKey: "kubernetes" },
      { name: "GitHub Actions", tag: "CI/CD", iconKey: "github" },
      { name: "Git", tag: "Version Control", iconKey: "git" },
      { name: "Agile & Scrum", tag: "Delivery", iconKey: "agile" },
      { name: "Confluence", tag: "Documentation", iconKey: "none" },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "premergency",
    company: "Premergency",
    role: "Working Student, Software Engineer",
    period: "July 2025 - Present",
    location: "Hürth, Germany",
    industry: "Public-Safety SaaS",
    current: true,
    summary:
      "Full-stack engineer on a multi-tenant SaaS platform that helps public emergency services analyse operational data on dashboards and interactive maps.",
    metrics: [
      { label: "Features Shipped", value: "15+ End-to-End" },
      { label: "E2E Test Cases", value: "40+ Playwright / Selenium" },
      { label: "Geo Data", value: "10k+ Coordinates" },
    ],
    tech: [
      { name: "React", iconKey: "react" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Spring Boot", iconKey: "spring" },
      { name: "PostGIS", iconKey: "postgis" },
      { name: "Playwright", iconKey: "playwright" },
      { name: "Kubernetes", iconKey: "kubernetes" },
    ],
    highlights: [
      "Delivered 15+ user-facing features end to end, from React UI to Spring Boot REST endpoints, SQL and Flyway migrations.",
      "Built geospatial map features with Mapbox GL, deck.gl and PostGIS: location management, reachability areas (isochrones) and population coverage.",
      "Redesigned large data tables with multi-column sorting, saved preferences, CSV export and two-way table–map sync.",
      "Maintain 40+ end-to-end tests in Playwright and Selenium using the Page Object Model.",
    ],
    caseStudyHref: "/projects/geospatial-analytics-platform",
  },
  {
    id: "huawei",
    company: "Huawei Technologies",
    role: "Software Engineer | Testing Engineer",
    period: "October 2024 - May 2025",
    location: "Islamabad, Pakistan",
    industry: "Telecom / Core Billing",
    summary:
      "Validated telecom modules inside the Core Billing System (CBS) through functional and integration testing.",
    metrics: [
      { label: "Test Cases", value: "120+ Executed" },
      { label: "Scope", value: "Functional + Integration" },
      { label: "System", value: "Core Billing (CBS)" },
    ],
    tech: [
      { name: "Functional Testing", iconKey: "qa" },
      { name: "Defect Tracking", iconKey: "jira" },
      { name: "Huawei CBS", iconKey: "huawei" },
    ],
    highlights: [
      "Manually executed 120+ test cases to validate reliability of telecom modules in the Core Billing System.",
      "Identified, documented and tracked bugs with standard defect tools, working with developers for quick resolution.",
    ],
  },
  {
    id: "mountain-tech",
    company: "Mountain Tech",
    role: "QA & Website Bug Analyst",
    period: "April 2024 - October 2024",
    location: "Islamabad, Pakistan",
    industry: "eCommerce",
    summary:
      "Diagnosed and resolved production defects on live eCommerce platforms across responsive test cycles.",
    metrics: [
      { label: "UI Stability", value: "+15%" },
      { label: "Coverage", value: "Cross-Browser" },
      { label: "Tracking", value: "JIRA" },
    ],
    tech: [
      { name: "JIRA", iconKey: "jira" },
      { name: "Cross-Browser Testing", iconKey: "qa" },
      { name: "HTML / CSS", iconKey: "html" },
    ],
    highlights: [
      "Documented reproduction steps and severity in JIRA and coordinated fix verification with developers.",
      "Ran cross-browser and interface compatibility testing, contributing to a 15% improvement in UI stability.",
    ],
  },
  {
    id: "fiverr",
    company: "Fiverr (Freelance)",
    role: "QA & Automation Support | Developer",
    period: "August 2022 - November 2024",
    location: "Remote",
    industry: "Freelance",
    summary:
      "Independent QA and web development for clients: websites and mobile apps.",
    metrics: [
      { label: "QA Projects", value: "10+ Completed" },
      { label: "Platforms", value: "WordPress · Strapi" },
      { label: "Work", value: "QA + Frontend + APIs" },
    ],
    tech: [
      { name: "WordPress", iconKey: "html" },
      { name: "API Integration", iconKey: "postman" },
      { name: "JavaScript", iconKey: "javascript" },
    ],
    highlights: [
      "Completed 10+ QA projects for websites and mobile apps, building frontend components and integrating APIs.",
      "Customised client sites on WordPress and Strapi CMS.",
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "uni-bonn",
    institution: "University of Bonn",
    degree: "M.Sc. Computer Science",
    period: "04/2025 - Present",
    location: "Bonn, Germany",
    distinction: "In Progress",
    summary:
      "Master's programme in Computer Science alongside a working-student engineering role.",
    tech: [
      { name: "Computer Science", iconKey: "bonn" },
    ],
    highlights: [
      "Combining advanced coursework with hands-on full-stack and test-automation work at Premergency.",
    ],
  },
  {
    id: "iqra",
    institution: "Iqra University Islamabad",
    degree: "B.S. Computer Science",
    period: "09/2020 - 04/2024",
    location: "Islamabad, Pakistan",
    distinction: "CGPA 3.26 / 4.00",
    summary:
      "Bachelor's degree with a final-year IoT project (Smart Bin).",
    tech: [
      { name: "Java", iconKey: "java" },
      { name: "SQL", iconKey: "sql" },
    ],
    highlights: [
      "Coursework: Object-Oriented Programming, Data Structures, Design & Analysis of Algorithms, Database Systems.",
    ],
  },
];

export const CV_DOCUMENTS: CvDocument[] = [
  {
    id: "cv-main",
    title: "Abdul Moiz: Software Engineer & QA Automation",
    language: "English",
    focus: "React / TypeScript, Spring Boot, PostGIS, Playwright & Selenium",
    updated: "2026 Edition",
    summary: "Full CV with experience, education, skills and projects.",
    pdfPath: "/cv/Abdul_Moiz_Resume.pdf",
    highlights: [
      "Working Student Software Engineer at Premergency",
      "3+ years in QA automation and full-stack development",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "huawei-cyber",
    title: "Huawei Certified: Cyber Security",
    issuer: "Huawei · Remote Delivery",
    issued: "Certified",
    focus: "Cyber security fundamentals",
    iconKey: "huawei",
  },
  {
    id: "hackathon",
    title: "2nd Place: National Hackathon",
    issuer: "25 universities",
    issued: "Achievement",
    focus: "Healthcare IT project",
    iconKey: "agile",
  },
];
