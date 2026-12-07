import { prisma } from "@/lib/prisma";

export interface SiteProfileData {
  name: string;
  title: string;
  description: string;
  url: string;
  email: string;
  phone: string | null;
  whatsapp: string | null;
  location: string | null;
  github: string | null;
  linkedin: string | null;
  instagram: string | null;
  facebook: string | null;
  twitterHandle: string | null;
  heroGreeting: string | null;
  heroSubtitle: string | null;
  heroDescription: string | null;
  aboutSummary: string | null;
  aboutMission: string | null;
  resumeSummary: string | null;
  statsExperience: string | null;
  statsProjects: string | null;
  statsTech: string | null;
  statsCerts: string | null;
  experiences: {
    id: string;
    company: string;
    role: string;
    period: string;
    highlights: string[];
    order: number;
  }[];
  educations: {
    id: string;
    degree: string;
    institution: string;
    location: string | null;
    period: string;
    order: number;
  }[];
  skillCategories: {
    id: string;
    title: string;
    icon: string | null;
    skills: string[];
    order: number;
  }[];
  certifications: {
    id: string;
    title: string;
    issuer: string | null;
    year: string | null;
    order: number;
  }[];
  languages: {
    id: string;
    name: string;
    level: string;
    order: number;
  }[];
}

const DEFAULT_PROFILE: SiteProfileData = {
  name: "Taher Mahram",
  title: "Software Engineer — Backend & AI Systems (LLM / RAG)",
  description:
    "Backend and AI engineer building Django/DRF platforms and LLM-powered products for enterprise teams across the Gulf and MENA.",
  url: "https://taher.pixovagency.com",
  email: "tahermahram0@gmail.com",
  phone: "+967 779991263",
  whatsapp: "+967733918465",
  location: "Sana'a, Yemen",
  github: "https://github.com/dev-taherm",
  linkedin: "https://www.linkedin.com/in/taher-mahram",
  instagram: "https://instagram.com/dev_taher",
  facebook: "https://www.facebook.com/taher.ali.moharam",
  twitterHandle: "@dev_taher",
  heroGreeting: "Hello, I'm",
  heroSubtitle: "Building Django/DRF platforms and LLM-powered products for teams across the Gulf and MENA.",
  heroDescription:
    "Backend and AI engineer with 4+ years of experience building Django/DRF platforms and LLM-powered products. Designed multi-tenant, RBAC-secured APIs serving 100+ active users and reduced manual processing time by 40%. Co-developed an Arabic legal-tech assistant for Saudi legal Q&A using OpenAI, Django/DRF, and Next.js.",
  aboutSummary:
    "Backend and AI engineer with 4+ years of experience building Django/DRF platforms and LLM-powered products. Designed multi-tenant, RBAC-secured APIs serving 100+ active users and reduced manual processing time by 40%. Co-developed an Arabic legal-tech assistant for Saudi legal Q&A using OpenAI, Django/DRF, and Next.js, with a focus on reliable, audit-safe systems. Native Arabic speaker with professional English — comfortable working with enterprise clients across the Gulf and MENA region.",
  aboutMission:
    "I build reliable, audit-safe software that turns complex business workflows into measurable outcomes — from multi-tenant platforms to production LLM features.",
  resumeSummary:
    "Backend and AI engineer with 4+ years of experience building Django/DRF platforms and LLM-powered products. Designed multi-tenant, RBAC-secured APIs serving 100+ active users and reduced manual processing time by 40%. Co-developed an Arabic legal-tech assistant for Saudi legal Q&A using OpenAI, Django/DRF, and Next.js. Strong background in audit-safe systems, multi-tenant architecture, and delivering for enterprise clients across the Gulf and MENA region.",
  statsExperience: "4+",
  statsProjects: "10+",
  statsTech: "20+",
  statsCerts: "2+",
  experiences: [
    {
      id: "default-exp-1",
      company: "Neo Platrix (Hopofy)",
      role: "Software Engineer",
      period: "Jan 2024 – Nov 2026",
      highlights: [
        "Led the design of the core product backend, building scalable REST APIs (Django/PostgreSQL) that serve 100+ active users with backward-compatible versioning.",
        "Modeled complex business workflows with strict audit trails and Role-Based Access Control (RBAC), reducing manual processing time by 40%.",
        "Implemented Django Channels and WebSockets to handle thousands of monthly events and real-time notifications.",
        "Built AI-assisted workflows with prompt templates and validation guardrails for AI-generated code, and automated suggestions that reduced repetitive engineering effort.",
        "Introduced structured logging, rate limiting, and standard error-handling patterns to improve system observability and stability under load.",
      ],
      order: 1,
    },
    {
      id: "default-exp-2",
      company: "Pixova Agency",
      role: "Software Engineer",
      period: "Nov 2022 – Dec 2023",
      highlights: [
        "Led end-to-end delivery of client-facing web products, from UI/UX mockups and architecture to deployment and hosting.",
        "Built and shipped full-stack web applications, including custom WordPress solutions, hosting configuration, and SEO optimization.",
        "Introduced Git workflows, testing practices, and CI pipelines that standardized delivery across client projects.",
        "Built workflow-management applications with Node.js and Firebase, automating internal processes.",
        "Developed responsive, cross-device HTML/CSS/Bootstrap frontends.",
      ],
      order: 2,
    },
    {
      id: "default-exp-3",
      company: "Khebrat Technology",
      role: "Web Developer Intern",
      period: "Mar 2022 – Aug 2022",
      highlights: [
        "Contributed to production web features and internal tooling as part of a delivery team.",
      ],
      order: 3,
    },
  ],
  educations: [
    {
      id: "default-edu-1",
      degree: "B.Sc. in Computer Science (Software Development), with Honors",
      institution: "Universiti Teknikal Malaysia Melaka (UTeM)",
      location: "Malaysia",
      period: "2018–2022",
      order: 1,
    },
  ],
  skillCategories: [
    {
      id: "default-skill-1",
      title: "Backend & Systems",
      icon: "Code",
      skills: ["Python", "Django", "DRF", "FastAPI", "Microservices", "System Design", "DDD", "Multi-tenancy", "RBAC", "REST API Design", "WebSockets"],
      order: 1,
    },
    {
      id: "default-skill-2",
      title: "AI & LLM Engineering",
      icon: "Brain",
      skills: ["LangChain", "RAG Pipelines", "Chroma", "FAISS", "OpenAI", "Open-Source Models", "Prompt Engineering", "Guardrails", "Hallucination Mitigation", "LiteLLM"],
      order: 2,
    },
    {
      id: "default-skill-3",
      title: "Cloud & DevOps",
      icon: "Cloud",
      skills: ["AWS (EC2, RDS, S3)", "Docker", "Git", "CI/CD", "Celery", "Rate Limiting", "Observability"],
      order: 3,
    },
    {
      id: "default-skill-4",
      title: "Data & Frontend",
      icon: "Palette",
      skills: ["PostgreSQL", "MySQL", "Firebase", "React", "Next.js", "RTL-first UI", "TypeScript", "Tailwind CSS"],
      order: 4,
    },
  ],
  certifications: [
    { id: "default-cert-1", title: "LLM Engineering & LangChain", issuer: "Udemy", year: null, order: 1 },
    { id: "default-cert-2", title: "RAG Pipelines & Vector Databases", issuer: "Self-study", year: null, order: 2 },
  ],
  languages: [
    { id: "default-lang-1", name: "Arabic", level: "Native", order: 1 },
    { id: "default-lang-2", name: "English", level: "Professional", order: 2 },
  ],
};

let cachedProfile: SiteProfileData | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 60_000; // 1 minute

export function invalidateProfileCache() {
  cachedProfile = null;
  cacheTimestamp = 0;
}

export async function getSiteProfile(): Promise<SiteProfileData> {
  const now = Date.now();
  if (cachedProfile && now - cacheTimestamp < CACHE_TTL_MS) {
    return cachedProfile;
  }

  try {
    const profile = await prisma.siteProfile.findUnique({
      where: { id: "default" },
      include: {
        experiences: { orderBy: { order: "asc" } },
        educations: { orderBy: { order: "asc" } },
        skillCategories: { orderBy: { order: "asc" } },
        certifications: { orderBy: { order: "asc" } },
        languages: { orderBy: { order: "asc" } },
      },
    });

    if (!profile) {
      return DEFAULT_PROFILE;
    }

    const result: SiteProfileData = {
      name: profile.name,
      title: profile.title,
      description: profile.description,
      url: profile.url,
      email: profile.email,
      phone: profile.phone,
      whatsapp: profile.whatsapp,
      location: profile.location,
      github: profile.github,
      linkedin: profile.linkedin,
      instagram: profile.instagram,
      facebook: profile.facebook,
      twitterHandle: profile.twitterHandle,
      heroGreeting: profile.heroGreeting,
      heroSubtitle: profile.heroSubtitle,
      heroDescription: profile.heroDescription,
      aboutSummary: profile.aboutSummary,
      aboutMission: profile.aboutMission,
      resumeSummary: profile.resumeSummary,
      statsExperience: profile.statsExperience,
      statsProjects: profile.statsProjects,
      statsTech: profile.statsTech,
      statsCerts: profile.statsCerts,
      experiences: profile.experiences.map((e) => ({
        id: e.id,
        company: e.company,
        role: e.role,
        period: e.period,
        highlights: safeJsonParse(e.highlights, []),
        order: e.order,
      })),
      educations: profile.educations.map((e) => ({
        id: e.id,
        degree: e.degree,
        institution: e.institution,
        location: e.location,
        period: e.period,
        order: e.order,
      })),
      skillCategories: profile.skillCategories.map((sc) => ({
        id: sc.id,
        title: sc.title,
        icon: sc.icon,
        skills: safeJsonParse(sc.skills, []),
        order: sc.order,
      })),
      certifications: profile.certifications.map((c) => ({
        id: c.id,
        title: c.title,
        issuer: c.issuer,
        year: c.year,
        order: c.order,
      })),
      languages: profile.languages.map((l) => ({
        id: l.id,
        name: l.name,
        level: l.level,
        order: l.order,
      })),
    };

    cachedProfile = result;
    cacheTimestamp = now;
    return result;
  } catch {
    return DEFAULT_PROFILE;
  }
}

function safeJsonParse<T>(value: string, fallback: T): T {
  try {
    const parsed: unknown = JSON.parse(value);
    return (Array.isArray(parsed) ? parsed : fallback) as T;
  } catch {
    return fallback;
  }
}
