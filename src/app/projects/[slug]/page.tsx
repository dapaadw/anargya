import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isN8n = project.slug === "pelitadesa-ai";
  const isSipas = project.slug === "sipas-malang";

  return (
    <article className="container-swiss pb-24 pt-28 sm:pt-32">
      <Link
        href="/#projects"
        className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
      >
        ← Back to projects
      </Link>

      <header className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--fg-subtle)]">
          <span>{project.category}</span>
          <span>·</span>
          <span>{project.role}</span>
          <span>·</span>
          <span>{project.period}</span>
        </div>

        <h1 className="font-editorial mt-3 text-3xl font-medium tracking-tight text-[var(--fg)] sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--fg-muted)]">
          {project.summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        {(project.repoUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-wider">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--fg)] px-5 py-2 font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
              >
                Live Site ↗
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-2 font-medium text-[var(--fg)] transition-colors hover:bg-[var(--surface-hover)]"
              >
                Repository ↗
              </a>
            )}
          </div>
        )}
      </header>

      {project.image && (
        <div className="mt-8 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <div
            className={`relative aspect-[16/9] w-full overflow-hidden ${
              isN8n ? "bg-[#181818]" : isSipas ? "bg-[#f7faf8]" : ""
            }`}
          >
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              quality={90}
              loading="eager"
              className={
                isN8n || isSipas ? "object-contain p-3" : "object-cover object-top"
              }
            />
          </div>
        </div>
      )}

      <div className="mt-10 divide-y divide-[var(--border)] border-t border-[var(--border)]">
        <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12">
          <h2 className="font-editorial text-2xl font-medium text-[var(--fg)] md:col-span-4">
            Overview
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-[var(--fg-muted)] md:col-span-8">
            {project.problem}
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12">
          <h2 className="font-editorial text-2xl font-medium text-[var(--fg)] md:col-span-4">
            {project.image ? "Implementation" : "Setup"}
          </h2>
          <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-[var(--fg-muted)] md:col-span-8">
            {project.architectureNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12">
          <h2 className="font-editorial text-2xl font-medium text-[var(--fg)] md:col-span-4">
            {project.image ? "Contributions" : "Highlights"}
          </h2>
          <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-[var(--fg-muted)] md:col-span-8">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {project.tradeoffs && project.tradeoffs.length > 0 && (
          <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12">
            <h2 className="font-editorial text-2xl font-medium text-[var(--fg)] md:col-span-4">
              {project.image ? "Decisions" : "Notes"}
            </h2>
            <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 md:col-span-8">
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--fg-muted)]">
                {project.tradeoffs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
