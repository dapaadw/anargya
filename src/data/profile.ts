import type { ProjectSlug } from "@/data/projects";

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SkillCardItem {
  name: string;
  subtitle: string;
  code: string;
  projects?: ProjectSlug[];
  usageNote?: string;
}

export const PROFILE = {
  name: "Daffa Dwika Anargya",
  headline: "Full-Stack & Backend Developer",
  subheadline: "Information Technology Undergraduate at Universitas Brawijaya",
  location: "Malang, Indonesia",
  expectedGraduation: "Expected Jul 2028",
  summary:
    "Undergraduate Information Technology student at Universitas Brawijaya specializing in full-stack web development and backend engineering, with a hands-on interest in DevOps. Experienced in building web platforms with Next.js, React, Prisma ORM, and PostgreSQL, developing automated AI chatbots with n8n and Pinecone, and teaching core algorithms and data structures.",
  email: "dwikaanargya@gmail.com",
  github: "https://github.com/dapaadw/",
  linkedin: "https://www.linkedin.com/in/anargya25/",
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Data Structures and Algorithms Teaching Assistant",
    organization: "Faculty of Computer Science, Universitas Brawijaya",
    location: "Malang, Indonesia",
    period: "Sep 2026 – Present",
    highlights: [
      "Instruct 34 undergraduate students across weekly laboratory practicums covering core data structures including linked lists, stacks, queues, and binary search trees.",
      "Prepare Virtual Programming Lab (VPL) test cases and review student code implementations to ensure algorithmic efficiency and proper time/space complexity.",
    ],
  },
  {
    role: "Student Mentor, Supervisor Division",
    organization: "Synergy of Symphony 2025, Universitas Brawijaya",
    location: "Malang, Indonesia",
    period: "Sep 2025 – Oct 2025",
    highlights: [
      "Mentored a cohort of 25+ incoming students to support academic adaptation, university compliance, and professional discipline within the faculty.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Java", "PHP", "JavaScript", "TypeScript", "SQL (PostgreSQL, MySQL)"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React.js", "Next.js", "Laravel", "Express.js", "Prisma ORM"],
  },
  {
    category: "Tools & Infrastructure",
    items: [
      "Linux (Debian, Ubuntu)",
      "Docker",
      "Docker Compose",
      "Git",
      "Vercel",
      "Postman",
      "n8n",
      "Pinecone",
      "WhatsApp API",
    ],
  },
];

export const SKILL_CARDS: SkillCardItem[] = [
  { name: "Next.js", subtitle: "Full-Stack Framework", code: "NX", projects: ["bem-fh-unand"] },
  {
    name: "React.js",
    subtitle: "UI Library",
    code: "RE",
    projects: ["bem-fh-unand", "sipas-malang"],
  },
  { name: "TypeScript", subtitle: "Typed JavaScript", code: "TS", projects: ["sipas-malang"] },
  {
    name: "JavaScript",
    subtitle: "Web Language",
    code: "JS",
    projects: ["bem-fh-unand", "sipas-malang"],
  },
  { name: "Prisma ORM", subtitle: "Type-Safe ORM", code: "PR", projects: ["bem-fh-unand"] },
  { name: "PostgreSQL", subtitle: "Relational DB", code: "PG", projects: ["bem-fh-unand"] },
  {
    name: "MySQL",
    subtitle: "Relational DB",
    code: "SQ",
    usageNote: "Coursework & Relational Database Systems",
  },
  {
    name: "Express.js",
    subtitle: "Node.js APIs",
    code: "EX",
    usageNote: "Backend REST API Development",
  },
  {
    name: "Laravel",
    subtitle: "PHP Framework",
    code: "LV",
    usageNote: "PHP Full-Stack Web Applications",
  },
  { name: "Java", subtitle: "Core OOP & DSA", code: "JV", usageNote: "DSA Teaching Assistant & OOP" },
  { name: "PHP", subtitle: "Server Scripting", code: "PH", usageNote: "Server-Side Web Development" },
  { name: "Linux", subtitle: "Debian & Ubuntu", code: "LX", projects: ["debian-homelab"] },
  { name: "Docker", subtitle: "Containers & Compose", code: "DK", projects: ["debian-homelab"] },
  {
    name: "Git",
    subtitle: "Version Control",
    code: "GT",
    projects: ["bem-fh-unand", "sipas-malang", "pelitadesa-ai", "debian-homelab"],
  },
  {
    name: "Vercel",
    subtitle: "Cloud Deployment",
    code: "VC",
    projects: ["sipas-malang"],
    usageNote: "Production hosting for SIPAS-Malang & web deployments",
  },
  {
    name: "n8n & Pinecone",
    subtitle: "Automation & Vector DB",
    code: "AI",
    projects: ["pelitadesa-ai"],
  },
];
