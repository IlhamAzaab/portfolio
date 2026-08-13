"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Copy,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { profile } from "@/lib/data";
import { Reveal, SectionHeading, Magnetic } from "@/components/motion-primitives";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    copyable: true,
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: profile.phone,
    href: `https://wa.me/${profile.phoneRaw.replace("+", "")}`,
    copyable: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: profile.linkedinHandle,
    href: profile.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: profile.githubHandle,
    href: profile.github,
  },
  {
    icon: Globe,
    label: "Live product",
    value: "meezo.lk",
    href: profile.website,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function copy(v: string) {
    navigator.clipboard?.writeText(v);
    setCopied(v);
    setTimeout(() => setCopied(null), 1800);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name || "someone"}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n—\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  const field =
    "w-full rounded-xl border border-[rgb(var(--line)/0.12)] bg-[rgb(var(--line)/0.04)] px-4 py-3 text-[14px] text-fg placeholder:text-fg-faint outline-none transition-all duration-300 focus:border-accent/50 focus:bg-[rgb(var(--line)/0.06)] focus:ring-4 focus:ring-accent/10";

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something"
        subtitle="Open to internships, freelance builds and research collaboration. I reply to everything — usually within a day."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* ---------------- left: channels ---------------- */}
        <Reveal>
          <div className="flex h-full flex-col rounded-[1.5rem] glass card-shadow p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-white">
                <Send className="h-5 w-5" strokeWidth={2} />
              </span>
              <div>
                <p className="text-[15px] font-semibold">Direct channels</p>
                <p className="flex items-center gap-1.5 text-[12px] text-fg-faint">
                  <span className="animate-pulse-ring h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Usually replies within 24 hours
                </p>
              </div>
            </div>

            <ul className="space-y-2.5">
              {channels.map((c, i) => (
                <motion.li
                  key={c.label}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="group flex items-center gap-3 rounded-2xl border border-[rgb(var(--line)/0.08)] bg-[rgb(var(--line)/0.03)] p-3 transition-all duration-300 hover:border-accent/30 hover:bg-[rgb(var(--line)/0.055)]">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[rgb(var(--line)/0.06)] text-fg-muted transition-colors duration-300 group-hover:text-accent">
                      <c.icon className="h-4 w-4" strokeWidth={2} />
                    </span>

                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="min-w-0 flex-1"
                    >
                      <p className="text-[11px] uppercase tracking-wider text-fg-faint">
                        {c.label}
                      </p>
                      <p className="truncate text-[13.5px] font-medium">
                        {c.value}
                      </p>
                    </a>

                    {c.copyable ? (
                      <button
                        type="button"
                        onClick={() => copy(c.value)}
                        aria-label={`Copy ${c.label}`}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-fg-faint transition-all duration-300 hover:bg-[rgb(var(--line)/0.08)] hover:text-fg"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copied === c.value ? (
                            <motion.span
                              key="check"
                              initial={{ scale: 0.5, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.5, opacity: 0 }}
                            >
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ scale: 0.5, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.5, opacity: 0 }}
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    ) : (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto flex items-center gap-2 pt-6 text-[12.5px] text-fg-faint">
              <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
              {profile.location} · open to remote &amp; relocation
            </div>
          </div>
        </Reveal>

        {/* ---------------- right: form ---------------- */}
        <Reveal delay={0.1}>
          <form
            onSubmit={submit}
            className="glow-frame flex h-full flex-col rounded-[1.5rem] glass card-shadow p-6 sm:p-8"
          >
            <p className="mb-1 text-[15px] font-semibold">Send a message</p>
            <p className="mb-6 text-[12.5px] text-fg-faint">
              This opens your mail client with everything pre-filled.
            </p>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-[12px] font-medium text-fg-muted"
                >
                  Full name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={field}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[12px] font-medium text-fg-muted"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className={field}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-[12px] font-medium text-fg-muted"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you building?"
                  className={`${field} resize-none`}
                />
              </div>
            </div>

            <Magnetic className="mt-6 w-full" strength={0.15}>
              <button
                type="submit"
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-fg py-3.5 text-[14px] font-semibold text-bg transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-[900ms] group-hover:translate-x-full" />
                <AnimatePresence mode="wait" initial={false}>
                  {sent ? (
                    <motion.span
                      key="sent"
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" strokeWidth={2.4} />
                      Opening your mail app…
                    </motion.span>
                  ) : (
                    <motion.span
                      key="send"
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Send className="h-4 w-4" strokeWidth={2.2} />
                      Send message
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </Magnetic>

            <p className="mt-4 text-center text-[11.5px] text-fg-faint">
              Prefer email? Write to{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-accent underline underline-offset-2"
              >
                {profile.email}
              </a>
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
