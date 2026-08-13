"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Play,
  X,
  Sparkles,
  FileText,
  Database,
} from "lucide-react";
import { Github } from "@/components/brand-icons";
import { projects } from "@/lib/data";
import ProjectPreview from "@/components/project-preview";
import { SectionHeading, SpotlightCard } from "@/components/motion-primitives";

const EASE = [0.22, 1, 0.36, 1] as const;

function LinkIcon({ kind }: { kind: string }) {
  const cls = "h-3.5 w-3.5";
  if (kind === "code") return <Github className={cls} strokeWidth={2} />;
  if (kind === "store") return <Play className={cls} strokeWidth={2} />;
  if (kind === "paper") return <FileText className={cls} strokeWidth={2} />;
  if (kind === "data") return <Database className={cls} strokeWidth={2} />;
  return <Globe className={cls} strokeWidth={2} />;
}

export default function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const open = projects.find((p) => p.slug === openSlug) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenSlug(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built and shipped"
        subtitle="A selection of work that reflects how I think about systems — the modelling and the engineering both have to be right."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.08 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        className="grid gap-4 md:grid-cols-2"
      >
        {projects.map((p, i) => (
          <motion.article
            key={p.slug}
            variants={{
              hidden: { opacity: 0, y: 36, filter: "blur(10px)" },
              show: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.8, ease: EASE },
              },
            }}
            className={p.featured && i === 0 ? "md:col-span-2" : ""}
          >
            <SpotlightCard
              accent={p.accent}
              className="group relative h-full overflow-hidden rounded-[1.5rem] glass card-shadow transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* accent hairline that lights up on hover */}
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-40 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)`,
                }}
              />

              <div
                className={
                  p.featured && i === 0
                    ? "grid md:grid-cols-[1fr_1.05fr]"
                    : "flex flex-col"
                }
              >
                {/* preview */}
                <div
                  className={`relative overflow-hidden ${
                    p.featured && i === 0
                      ? "h-52 md:order-2 md:h-full md:min-h-[300px]"
                      : "h-44"
                  }`}
                >
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                    <ProjectPreview slug={p.slug} accent={p.accent} />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgb(var(--surface) / 0.06), transparent 55%)",
                    }}
                  />
                </div>

                {/* body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    {p.status && (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider"
                        style={{
                          color: p.accent,
                          background: `color-mix(in srgb, ${p.accent} 14%, transparent)`,
                          boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${p.accent} 30%, transparent)`,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: p.accent }}
                        />
                        {p.status}
                      </span>
                    )}
                    <span className="text-[11.5px] text-fg-faint">{p.period}</span>
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight sm:text-[1.35rem]">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] font-medium text-fg-muted">
                    {p.subtitle}
                  </p>

                  <p className="mt-3 text-pretty text-[13.5px] leading-relaxed text-fg-muted">
                    {p.summary}
                  </p>

                  {/* metrics for the flagship */}
                  {p.metrics && (
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {p.metrics.map((m) => (
                        <div key={m.label}>
                          <p
                            className="text-[17px] font-semibold tracking-tight"
                            style={{ color: p.accent }}
                          >
                            {m.value}
                          </p>
                          <p className="mt-0.5 text-[10.5px] leading-tight text-fg-faint">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* tech */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 7).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-[rgb(var(--line)/0.06)] px-2 py-1 text-[10.5px] text-fg-muted ring-1 ring-[rgb(var(--line)/0.06)]"
                      >
                        {t}
                      </span>
                    ))}
                    {p.tech.length > 7 && (
                      <span className="rounded-md px-2 py-1 text-[10.5px] text-fg-faint">
                        +{p.tech.length - 7}
                      </span>
                    )}
                  </div>

                  {/* actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setOpenSlug(p.slug)}
                      className="group/btn flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-[12.5px] font-semibold text-bg transition-transform duration-300 hover:scale-[1.03]"
                    >
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
                      Case study
                    </button>
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-full border border-[rgb(var(--line)/0.14)] px-3.5 py-2 text-[12.5px] font-medium text-fg-muted transition-all duration-300 hover:scale-[1.03] hover:text-fg"
                        style={{ ["--accent" as string]: p.accent }}
                      >
                        <LinkIcon kind={l.kind} />
                        {l.label}
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.article>
        ))}
      </motion.div>

      {/* ---------------- case-study modal ---------------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          >
            <div
              className="absolute inset-0 bg-black/55 backdrop-blur-md"
              onClick={() => setOpenSlug(null)}
            />

            <motion.div
              initial={{ y: 60, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-[rgb(var(--line)/0.12)] bg-bg-elev shadow-2xl sm:rounded-[1.75rem]"
            >
              {/* header preview */}
              <div className="relative h-40 overflow-hidden sm:h-48">
                <ProjectPreview slug={open.slug} accent={open.accent} hideBadge />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-elev via-bg-elev/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setOpenSlug(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition-transform hover:scale-110"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-9">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-[11.5px] text-fg-faint">
                  <span>{open.period}</span>
                  {open.role && (
                    <>
                      <span>·</span>
                      <span>{open.role}</span>
                    </>
                  )}
                </div>

                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {open.title}
                </h3>
                <p className="mt-1 text-[14px] text-fg-muted">{open.subtitle}</p>

                <p className="mt-5 text-pretty text-[14.5px] leading-[1.8] text-fg-muted">
                  {open.summary}
                </p>

                {open.metrics && (
                  <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-[rgb(var(--line)/0.1)] bg-[rgb(var(--line)/0.03)] p-5 sm:grid-cols-4">
                    {open.metrics.map((m) => (
                      <div key={m.label}>
                        <p
                          className="text-xl font-semibold tracking-tight"
                          style={{ color: open.accent }}
                        >
                          {m.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-fg-faint">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <h4 className="mt-8 mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-fg-faint">
                  What I built
                </h4>
                <ul className="space-y-3">
                  {open.highlights.map((h, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * i + 0.15, duration: 0.5 }}
                      className="flex gap-3 text-[14px] leading-relaxed text-fg-muted"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: open.accent }}
                      />
                      {h}
                    </motion.li>
                  ))}
                </ul>

                <h4 className="mt-8 mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-fg-faint">
                  Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {open.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-[rgb(var(--line)/0.06)] px-2.5 py-1.5 text-[12px] text-fg-muted ring-1 ring-[rgb(var(--line)/0.06)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {open.links.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-2">
                    {open.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-full bg-fg px-4 py-2.5 text-[13px] font-semibold text-bg transition-transform hover:scale-[1.03]"
                      >
                        <LinkIcon kind={l.kind} />
                        {l.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
