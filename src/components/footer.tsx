"use client";

import Link from "next/link";
import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { profile, navLinks } from "@/lib/data";

export default function Footer() {
  const socials = [
    { icon: Github, href: profile.github, label: "GitHub" },
    { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
  ];

  return (
    <footer className="relative mt-10 border-t border-[rgb(var(--line)/0.09)]">
      {/* oversized watermark name */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden px-5 pt-14 text-center"
      >
        <span className="block bg-gradient-to-b from-[rgb(var(--line)/0.13)] to-transparent bg-clip-text text-[13vw] font-semibold leading-[0.85] tracking-tighter text-transparent">
          {profile.name}
        </span>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-10 pt-8 sm:px-6">
        <div className="flex flex-col gap-8 border-t border-[rgb(var(--line)/0.08)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/#home" className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-[13px] font-bold text-white">
                MI
              </span>
              <span className="text-[15px] font-semibold tracking-tight">
                {profile.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-fg-faint">
              {profile.tagline} at the {profile.university}. Building in{" "}
              {profile.location}.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[13px] text-fg-muted transition-colors hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-xl glass text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
              >
                <s.icon className="h-[17px] w-[17px]" strokeWidth={1.9} />
              </a>
            ))}
            <a
              href="#home"
              aria-label="Back to top"
              className="grid h-10 w-10 place-items-center rounded-xl glass text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
            >
              <ArrowUp className="h-[17px] w-[17px]" strokeWidth={1.9} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[rgb(var(--line)/0.08)] pt-6 text-[11.5px] text-fg-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js, Tailwind CSS and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
