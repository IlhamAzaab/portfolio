import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { getPosts, formatDate } from "@/lib/posts";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on production engineering — debugging, routing, database performance and the things that only show up once real users arrive.",
};

export default function BlogIndex() {
  const posts = getPosts();

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-36 sm:px-6 sm:pt-40">
      <SectionHeading
        eyebrow="Writing"
        title="Notes from production"
        subtitle="Things I learned the expensive way — mostly while running a live delivery platform with real money and real riders moving through it."
      />

      <div className="space-y-4">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link href={`/blog/${p.slug}`} className="group block">
              <article className="relative overflow-hidden rounded-[1.5rem] glass card-shadow p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/30 sm:p-8">
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11.5px] text-fg-faint">
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                  <span>·</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3" strokeWidth={2} />
                    {p.readingTime} min read
                  </span>
                </div>

                <h2 className="text-pretty text-xl font-semibold leading-snug tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-[1.6rem]">
                  {p.title}
                </h2>

                <p className="mt-3 text-pretty text-[14px] leading-relaxed text-fg-muted">
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[rgb(var(--line)/0.06)] px-2 py-1 text-[10.5px] text-fg-muted ring-1 ring-[rgb(var(--line)/0.06)]"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="ml-auto flex items-center gap-1 text-[12.5px] font-medium text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                </div>
              </article>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
