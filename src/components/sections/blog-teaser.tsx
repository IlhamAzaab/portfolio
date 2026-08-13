import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { formatDate, type Post } from "@/lib/posts";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export default function BlogTeaser({ posts }: { posts: Post[] }) {
  return (
    <section id="writing" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Writing"
        title="Notes from production"
        subtitle="Things I learned the expensive way, written down so the next person doesn't have to."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link href={`/blog/${p.slug}`} className="group block h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] glass card-shadow p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/30">
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="mb-3 flex items-center gap-2 text-[11px] text-fg-faint">
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" strokeWidth={2} />
                    {p.readingTime} min
                  </span>
                </div>

                <h3 className="text-pretty text-[16.5px] font-semibold leading-snug tracking-tight transition-colors duration-300 group-hover:text-accent">
                  {p.title}
                </h3>

                <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-fg-muted">
                  {p.description}
                </p>

                <span className="mt-auto flex items-center gap-1 pt-5 text-[12.5px] font-medium text-accent">
                  Read
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.2}
                  />
                </span>
              </article>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-[13.5px] font-semibold transition-all duration-300 hover:scale-[1.03] hover:text-accent"
        >
          All writing
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
        </Link>
      </div>
    </section>
  );
}
