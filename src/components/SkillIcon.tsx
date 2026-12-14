"use client";

import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiJavascript,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

const SKILL_ICON_MAP: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  "React.js": SiReact,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Prisma ORM": SiPrisma,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  "Express.js": SiExpress,
  Laravel: SiLaravel,
  Java: FaJava,
  PHP: SiPhp,
  Linux: SiLinux,
  Docker: SiDocker,
  Git: SiGit,
  Vercel: SiVercel,
  "n8n & Pinecone": SiN8N,
};

export function SkillIcon({
  name,
  className = "h-3.5 w-3.5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = SKILL_ICON_MAP[name];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden="true" />;
}
