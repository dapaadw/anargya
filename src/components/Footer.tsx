import { PROFILE } from "@/data/profile";
import { CopyEmailPill } from "./CopyEmailPill";

export function Footer() {
  return (
    <footer
      id="contact"
      className="mt-auto scroll-mt-20 border-t border-[var(--border)] py-20 md:py-28"
    >
      <div className="container-swiss">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Left column: monumental muted CONTACT */}
          <div className="md:col-span-5">
            <h2 className="display-section-title text-[var(--fg-subtle)]">
              Contact
            </h2>
          </div>

          {/* Right column: location, email + Copy, vertical links */}
          <div className="space-y-8 md:col-span-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
                {PROFILE.location}
              </p>
              <p className="font-editorial mt-3 max-w-[44ch] text-2xl font-normal leading-snug text-[var(--fg)]">
                Open to software engineering, backend, and DevOps internships or collaborations.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
                Get in touch
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-sm uppercase tracking-wider text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 transition-opacity hover:opacity-75"
                >
                  {PROFILE.email}
                </a>
                <CopyEmailPill email={PROFILE.email} />
              </div>
            </div>

            <ul className="flex flex-col gap-2.5 font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--fg)]"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--fg)]"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--fg)]"
                >
                  Resume PDF ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-[var(--border)] pt-6 font-mono text-xs text-[var(--fg-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.name}</p>
          <p>Built with Next.js &amp; TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
