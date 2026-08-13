"use client";

import { motion } from "framer-motion";
import { tools, skillGroups } from "@/lib/data";
import TechIcon from "@/components/tech-icon";
import {
  Reveal,
  SectionHeading,
  SpotlightCard,
} from "@/components/motion-primitives";

export default function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Tools & Technologies"
        title="The stack I actually ship with"
        subtitle="Every tool listed here is backed by something I've built and put in front of real users — not a tutorial I skimmed."
      />

      {/* ------------- tool grid ------------- */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.035 } },
        }}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      >
        {tools.map((t) => (
          <motion.div
            key={t.name}
            variants={{
              hidden: { opacity: 0, y: 22, scale: 0.96 },
              show: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <SpotlightCard
              accent={t.color || undefined}
              className="group relative flex h-full items-center gap-3 overflow-hidden rounded-2xl glass p-3.5 transition-all duration-400 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)]"
            >
              <span
                className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[rgb(var(--line)/0.1)] bg-[rgb(var(--line)/0.05)] transition-transform duration-400 group-hover:scale-110 group-hover:rotate-3 ${
                  t.color ? "" : "text-fg"
                }`}
                style={t.color ? { color: t.color } : undefined}
              >
                <TechIcon
                  name={t.icon}
                  className="h-[19px] w-[19px] text-current [.dark_&]:drop-shadow-[0_0_10px_currentColor]"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold leading-tight">
                  {t.name}
                </span>
                <span className="block truncate text-[11px] text-fg-faint">
                  {t.category}
                </span>
              </span>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>

      {/* ------------- skill groups ------------- */}
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <div className="h-full rounded-2xl glass p-5">
              <h3 className="mb-3.5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-fg-faint">
                <span className="h-1 w-5 rounded-full bg-gradient-to-r from-accent to-accent-2" />
                {g.title}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="rounded-lg bg-[rgb(var(--line)/0.06)] px-2.5 py-1.5 text-[12px] text-fg-muted ring-1 ring-[rgb(var(--line)/0.06)] transition-colors duration-300 hover:text-fg hover:ring-accent/30"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
