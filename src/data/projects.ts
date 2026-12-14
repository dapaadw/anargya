export type ProjectSlug = "bem-fh-unand" | "sipas-malang" | "pelitadesa-ai" | "debian-homelab";
export type ProjectCategory = "Full-Stack" | "AI & Infra";

export interface Project {
  slug: ProjectSlug;
  category: ProjectCategory;
  featured?: boolean;
  title: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  problem: string;
  architectureNotes: string[];
  highlights: string[];
  tradeoffs: string[];
  // TODO: Add your GitHub repository URLs (and live URLs where public) when ready.
  repoUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "bem-fh-unand",
    category: "Full-Stack",
    featured: true,
    title: "Web Platform – BEM FH Universitas Andalas",
    role: "Full-Stack Developer",
    period: "Sep 2026 – Present",
    summary:
      "Full-stack organizational web platform featuring responsive landing interfaces, relational PostgreSQL data modeling via Prisma ORM, and Vercel deployment pipelines.",
    stack: ["Next.js", "React", "Prisma ORM", "PostgreSQL", "Vercel"],
    image: "/images/bem-fh.png",
    imageAlt: "BEM FH Universitas Andalas web platform homepage",
    liveUrl: "https://fhuk.unand.ac.id/bem/",
    problem:
      "Student executive organizations need a reliable, maintainable web presence to publish official announcements and executive profiles without relying on fragmented static pages.",
    architectureNotes: [
      "Next.js and React handle responsive UI rendering and interactive media modules.",
      "Prisma ORM provides type-safe relational queries against a PostgreSQL database for organizational announcements and executive profiles.",
      "Hosted on Vercel with configured deployment pipelines and cross-institutional technical coordination.",
    ],
    highlights: [
      "Developed responsive landing page interfaces and interactive media components using Next.js and React.",
      "Architected relational PostgreSQL database schemas and optimized server-side query flows via Prisma ORM to serve organizational announcements and executive profiles.",
      "Configured deployment pipelines and hosting parameters on Vercel, coordinating cross-institutional technical requirements for seamless remote integration.",
    ],
    tradeoffs: [
      // TODO: Replace with specific technical decisions, metrics, or lessons you learned while building this platform.
      "TODO: Document schema design choices or query optimizations you made in Prisma.",
      "TODO: Add a link to the repository if public.",
    ],
  },
  {
    slug: "sipas-malang",
    category: "Full-Stack",
    title: "SIPAS-Malang — Waste Analytics Platform",
    role: "Full-Stack Developer",
    period: "Nov 2026",
    summary:
      "Open-data waste monitoring and analytics platform for Malang City's 5 districts and TPA Supit Urang, featuring interactive Leaflet maps, Recharts balance dashboards, Google Sheets CSV sync, and 6-rule data validation.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Leaflet", "Recharts"],
    image: "/images/sipas-malang.png",
    imageAlt: "SIPAS-Malang waste analytics dashboard with KPI cards and Leaflet map",
    repoUrl: "https://github.com/dapaadw/sipas-malang",
    problem:
      "Municipal waste reporting from DLH Kota Malang spans 5 districts, 148 facilities, and TPA Supit Urang balance sheets, where missing values (NA) are easily misread as zeros and static annual tables lack district-level interactivity.",
    architectureNotes: [
      "React 19, TypeScript, and Vite power a 6-view analytics portal (Dashboard, District Comparison, Waste Balance, TPA Supit Urang, Data Quality, and Strategy Report).",
      "Ingestion pipeline parses live Google Sheets CSV feeds and local .xlsx/.csv uploads (via SheetJS) through a 6-rule validator preserving NA distinct from 0.",
      "Calculation engine (kpi.ts and validator.ts, unit-tested with Vitest) dynamically recomputes district share percentages, per-capita waste rates, and 7 official balance KPIs.",
      "Interactive Leaflet geospatial map plots Malang's 5 districts and TPA Supit Urang alongside Recharts visualizations and Excel/CSV/PDF exports.",
    ],
    highlights: [
      "Built a Smart Environment analytics portal tracking 731.29 tons/day of Malang municipal waste across 5 districts, 148 city facilities, and TPA Supit Urang.",
      "Engineered a 6-rule data validation and spreadsheet ingestion pipeline (.xlsx/.csv and Google Sheets CSV sync) enforcing NA ≠ 0 integrity and tested with Vitest.",
      "Implemented interactive Leaflet mapping, Recharts waste-balance charts, SWOT/TOWS strategy views, and downloadable Excel/CSV/PDF reports.",
    ],
    tradeoffs: [
      "Enforced strict separation between raw inputs (population, daily/annual waste tonnage) and derived KPIs (per-capita kg/day and district share %) so synced sheets always reconcile accurately.",
      "Client-side SheetJS parsing paired with React Context enables instant spreadsheet upload testing and NA-rule inspection without needing a dedicated database backend.",
    ],
  },
  {
    slug: "pelitadesa-ai",
    category: "AI & Infra",
    title: "PelitaDesa WhatsApp AI Assistant",
    role: "Lead Developer",
    period: "Jul 2026 – Aug 2026",
    summary:
      "Automated WhatsApp AI chatbot built during MMD FILKOM using n8n, WhatsApp API, and Pinecone vector database to provide 24/7 village administrative guidance.",
    stack: ["n8n", "WhatsApp API", "Pinecone"],
    image: "/images/n8n-pelitadesa.png",
    imageAlt: "PelitaDesa n8n WhatsApp AI agent and Pinecone RAG workflow",
    problem:
      "Rural residents in Desa Sidorejo often faced manual delays when checking civil registration prerequisites and administrative document templates outside office hours.",
    architectureNotes: [
      "Incoming resident messages arrive via the WhatsApp Trigger and route to the PelitaDesa AI Agent in n8n (using Groq with Gemini fallback and session chat memory).",
      "The agent queries a Pinecone Village Knowledge Base indexed with Gemini Embeddings for village administrative procedures and civil registration checklists.",
      "A separate ingestion pipeline pulls village documents from Google Drive, splits text with a Recursive Character Text Splitter, and upserts embeddings into Pinecone.",
    ],
    highlights: [
      "Architected and deployed an automated WhatsApp AI chatbot during MMD FILKOM using n8n, WhatsApp API, and Pinecone vector database to digitize village administrative procedures and civil registration checklists in Desa Sidorejo.",
      "Reduced public inquiry processing time by providing rural residents with 24/7 automated access to administrative prerequisites and village document templates.",
    ],
    tradeoffs: [
      // TODO: Replace with concrete details about your n8n workflow structure, chunking strategy, or user feedback.
      "TODO: Describe how you structured document chunks or retrieval accuracy in Pinecone.",
      "TODO: Add a link to a sanitized workflow diagram or repository if public.",
    ],
  },
  {
    slug: "debian-homelab",
    category: "AI & Infra",
    title: "Debian Linux Homelab",
    role: "Personal Homelab",
    period: "Feb 2026 – Present",
    summary:
      "Personal Debian Linux server environment running containerized services with Docker and Docker Compose to practice deployments and remote networking.",
    stack: ["Debian Linux", "Docker", "Docker Compose"],
    problem:
      "Cloud managed platforms abstract away OS-level networking and container lifecycles. Running a dedicated Debian server provides hands-on Linux and Docker deployment experience.",
    architectureNotes: [
      "Headless Debian Linux host running isolated services via Docker and Docker Compose.",
      "Configured remote networking to securely access and administer self-hosted internal services.",
    ],
    highlights: [
      "Maintain a personal Debian Linux server using Docker and Docker Compose to practice containerized deployments and remote networking.",
    ],
    tradeoffs: [
      // TODO: Add your own reflections on what you learned about Linux administration or Docker networking.
      "TODO: Document a concrete debugging or deployment lesson from maintaining your Debian server.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
