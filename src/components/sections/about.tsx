"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award } from "lucide-react";
import { profile, stats, education, leadership } from "@/lib/data";
import Lanyard from "@/components/lanyard";
import { Counter, Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <Reveal>
        <div className="glow-frame relative overflow-hidden rounded-[2rem] glass card-shadow">
          {/* internal glow wash */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-[90px]"
            style={{ background: "var(--accent)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full opacity-25 blur-[100px]"
            style={{ background: "var(--accent-2)" }}
          />

          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-6 lg:p-14">
            {/* ---------- left: copy + stats ---------- */}
            <div>
              <Reveal y={18}>
                <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent/12 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-accent ring-1 ring-accent/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  About Me
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Building things that{" "}
                  <span className="text-gradient">stay running</span>.
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-5 max-w-xl text-pretty text-[15px] leading-[1.85] text-fg-muted">
                  {profile.bio}
                </p>
              </Reveal>

              {/* stats */}
              <Stagger className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
                {stats.map((s) => (
                  <StaggerItem key={s.label}>
                    <div className="group">
                      <p className="text-[1.75rem] font-semibold tracking-tight sm:text-[2rem]">
                        <Counter
                          value={s.value}
                          decimals={s.decimals}
                          suffix={s.suffix}
                          suffixClassName="text-accent"
                        />
                      </p>
                      <p className="mt-1 text-[12.5px] font-medium">{s.label}</p>
                      <p className="mt-0.5 text-[11px] text-fg-faint">{s.sub}</p>
                      <span className="mt-3 block h-px w-full origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>

              {/* education + leadership timeline */}
              <div className="mt-12 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-fg-faint">
                    <GraduationCap className="h-4 w-4 text-accent" strokeWidth={2} />
                    Education
                  </h3>
                  <ul className="space-y-5 border-l border-[rgb(var(--line)/0.14)] pl-5">
                    {education.map((e) => (
                      <motion.li
                        key={e.school}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                      >
                        <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-accent ring-4 ring-[color-mix(in_srgb,var(--accent)_18%,transparent)]" />
                        <p className="text-[14px] font-semibold leading-snug">
                          {e.school}
                        </p>
                        <p className="mt-0.5 text-[12.5px] leading-snug text-fg-muted">
                          {e.degree}
                        </p>
                        <p className="mt-1 text-[11.5px] text-fg-faint">
                          {e.period} · {e.detail}
                        </p>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-fg-faint">
                    <Award className="h-4 w-4 text-accent-2" strokeWidth={2} />
                    Leadership
                  </h3>
                  <ul className="space-y-5 border-l border-[rgb(var(--line)/0.14)] pl-5">
                    {leadership.map((l) => (
                      <motion.li
                        key={l.role}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                      >
                        <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-accent-2 ring-4 ring-[color-mix(in_srgb,var(--accent-2)_18%,transparent)]" />
                        <p className="text-[14px] font-semibold leading-snug">
                          {l.role}
                        </p>
                        <p className="mt-0.5 text-[12.5px] leading-snug text-fg-muted">
                          {l.org}
                        </p>
                        <p className="mt-1 text-[11.5px] text-fg-faint">{l.period}</p>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* ---------- right: lanyard ---------- */}
            <div className="flex items-start justify-center pt-2 lg:pt-0">
              <Lanyard />
            </div>
          </div>

          {/* footer strip */}
          <div className="relative flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[rgb(var(--line)/0.1)] px-7 py-4 text-[11.5px] text-fg-faint sm:px-10 lg:px-14">
            <span className="flex items-center gap-2">
              <Briefcase className="h-3.5 w-3.5" strokeWidth={2} />
              Founder &amp; Full-Stack Developer at Meezo
            </span>
            <span className="hidden sm:inline">·</span>
            <span>Working with heart, building with intent.</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
