"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Database, BookOpen } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { publication, experience } from "@/lib/data";
import {
  Reveal,
  SectionHeading,
  SpotlightCard,
} from "@/components/motion-primitives";

function Icon({ kind }: { kind: string }) {
  const cls = "h-3.5 w-3.5";
  if (kind === "code") return <Github className={cls} strokeWidth={2} />;
  if (kind === "data") return <Database className={cls} strokeWidth={2} />;
  return <FileText className={cls} strokeWidth={2} />;
}

export default function Research() {
  return (
    <section id="research" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Research & Experience"
        title="Published work, and the jobs behind it"
        subtitle="Peer-reviewed research alongside the commercial work that funds and sharpens it."
      />

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        {/* ---------------- publication ---------------- */}
        <Reveal>
          <SpotlightCard className="glow-frame h-full overflow-hidden rounded-[1.5rem] glass card-shadow">
            <div className="p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-accent ring-1 ring-accent/25">
                  <BookOpen className="h-3 w-3" strokeWidth={2.4} />
                  {publication.status}
                </span>
                <span className="text-[11.5px] text-fg-faint">
                  Peer-reviewed
                </span>
              </div>

              <h3 className="text-pretty text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-2xl">
                {publication.title}
              </h3>
              <p className="mt-2 text-[13px] font-medium text-fg-muted">
                {publication.venue}
              </p>

              <p className="mt-4 text-pretty text-[14px] leading-relaxed text-fg-muted">
                {publication.summary}
              </p>

              {/* results */}
              <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-[rgb(var(--line)/0.1)] bg-[rgb(var(--line)/0.03)] p-5 sm:grid-cols-4">
                {publication.results.map((r, i) => (
                  <motion.div
                    key={r.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.55 }}
                  >
                    <p className="text-xl font-semibold tracking-tight text-accent">
                      {r.value}
                    </p>
                    <p className="mt-0.5 text-[10.5px] leading-tight text-fg-faint">
                      {r.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              <ul className="mt-7 space-y-2.5">
                {publication.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-[13.5px] leading-relaxed text-fg-muted"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2">
                {publication.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-full border border-[rgb(var(--line)/0.14)] px-3.5 py-2 text-[12.5px] font-medium text-fg-muted transition-all duration-300 hover:scale-[1.03] hover:border-accent/40 hover:text-fg"
                  >
                    <Icon kind={l.kind} />
                    {l.label}
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* ---------------- experience ---------------- */}
        <Reveal delay={0.1}>
          <div className="h-full rounded-[1.5rem] glass card-shadow p-6 sm:p-8">
            <h3 className="mb-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-fg-faint">
              Work Experience
            </h3>

            <ol className="relative space-y-8 border-l border-[rgb(var(--line)/0.14)] pl-6">
              {experience.map((e, i) => (
                <motion.li
                  key={e.org}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <span className="absolute -left-[30px] top-1 grid h-4 w-4 place-items-center rounded-full bg-bg-elev ring-1 ring-[rgb(var(--line)/0.18)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                  </span>

                  <p className="text-[15px] font-semibold leading-snug">{e.role}</p>
                  <p className="mt-0.5 text-[13px] font-medium text-accent-2">
                    {e.org}
                  </p>
                  <p className="mt-1 text-[11.5px] text-fg-faint">
                    {e.period} · {e.location}
                  </p>

                  <ul className="mt-3 space-y-2">
                    {e.points.map((p, j) => (
                      <li
                        key={j}
                        className="flex gap-2.5 text-[13px] leading-relaxed text-fg-muted"
                      >
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[rgb(var(--line)/0.35)]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
