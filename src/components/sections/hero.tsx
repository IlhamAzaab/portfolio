"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin, Quote } from "lucide-react";
import { profile } from "@/lib/data";
import HoloCard from "@/components/holo-card";
import { Magnetic, SplitText } from "@/components/motion-primitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[100svh] max-w-6xl items-center px-5 pb-20 pt-32 sm:px-6 lg:pt-28"
    >
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* ---------------- LEFT ---------------- */}
        <div className="order-2 lg:order-1">
          {/* quote pill */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full glass py-1.5 pl-1.5 pr-4"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2">
              <Quote className="h-3 w-3 text-white" fill="currentColor" />
            </span>
            <span className="text-[12.5px] italic text-fg-muted">
              &ldquo;{profile.quote}&rdquo;
            </span>
          </motion.div>

          {/* heading */}
          <h1 className="text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-6xl lg:text-[4.1rem]">
            <span className="block">
              <SplitText text="Hi, I'm" delay={0.3} />
            </span>
            <span className="mt-1 block">
              <SplitText text={profile.firstName} delay={0.42} />{" "}
              <SplitText
                text={profile.lastName}
                delay={0.56}
                className="text-fg-faint"
              />
            </span>
          </h1>

          {/* role line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.75 }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm"
          >
            <span className="rounded-full bg-accent/12 px-3 py-1 font-medium text-accent ring-1 ring-accent/25">
              {profile.role}
            </span>
            <span className="flex items-center gap-1.5 text-fg-faint">
              <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
              {profile.location}
            </span>
          </motion.div>

          {/* paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.85 }}
            className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-fg-muted sm:text-base"
          >
            I build production systems that hold up outside a demo — a live
            delivery marketplace serving thousands of users across Sri Lanka,
            and machine-learning research published at peer-reviewed
            conferences. Currently reading Computer Science &amp; Engineering at
            the University of Moratuwa.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href={profile.cv}
                download
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-fg px-6 py-3.5 text-[14px] font-semibold text-bg transition-transform duration-300 hover:scale-[1.02]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-[900ms] group-hover:translate-x-full" />
                <Download className="h-4 w-4" strokeWidth={2.2} />
                Download CV
              </a>
            </Magnetic>

            <Magnetic>
              <Link
                href="#projects"
                className="group flex items-center gap-2 rounded-full glass px-6 py-3.5 text-[14px] font-semibold transition-all duration-300 hover:scale-[1.02] hover:text-accent"
              >
                Explore My Projects
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.2}
                />
              </Link>
            </Magnetic>
          </motion.div>

          {/* trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.2 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[12.5px] text-fg-faint"
          >
            <span className="flex items-center gap-2">
              <span className="animate-pulse-ring h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Meezo live in production
            </span>
            <span>MERCon 2026 · accepted paper</span>
            <span>Open to internships</span>
          </motion.div>
        </div>

        {/* ---------------- RIGHT ---------------- */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <HoloCard />
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.28em] text-fg-faint">
          Scroll
        </span>
        <span className="relative h-9 w-[22px] rounded-full border border-[rgb(var(--line)/0.25)]">
          <motion.span
            animate={{ y: [4, 16, 4], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent"
          />
        </span>
      </motion.div>
    </section>
  );
}
