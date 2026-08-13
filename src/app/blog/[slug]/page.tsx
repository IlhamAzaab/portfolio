import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { getPost, getPosts, formatDate } from "@/lib/posts";
import { profile } from "@/lib/data";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [profile.name],
    },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = getPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-6 sm:pt-40">
      <Link
        href="/blog"
        className="group mb-10 inline-flex items-center gap-2 text-[13px] font-medium text-fg-muted transition-colors hover:text-accent"
      >
        <ArrowLeft
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
          strokeWidth={2.2}
        />
        All writing
      </Link>

      <header>
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-fg-faint">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" strokeWidth={2} />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" strokeWidth={2} />
            {post.readingTime} min read
          </span>
        </div>

        <h1 className="text-balance text-3xl font-semibold leading-[1.15] tracking-tight sm:text-[2.6rem]">
          {post.title}
        </h1>

        <p className="mt-5 text-pretty text-[16px] leading-relaxed text-fg-muted">
          {post.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2 border-b border-[rgb(var(--line)/0.1)] pb-8">
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-md bg-[rgb(var(--line)/0.06)] px-2.5 py-1 text-[11px] text-fg-muted ring-1 ring-[rgb(var(--line)/0.06)]"
            >
              {t}
            </span>
          ))}
        </div>
      </header>

      <div
        className="prose-x mt-10"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {/* author card */}
      <div className="mt-16 flex flex-wrap items-center gap-4 rounded-2xl glass p-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-[15px] font-bold text-white">
          MI
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold">{profile.name}</p>
          <p className="mt-0.5 text-[12.5px] text-fg-muted">
            {profile.role} · {profile.location}
          </p>
        </div>
        <Link
          href="/#contact"
          className="rounded-full bg-fg px-4 py-2 text-[12.5px] font-semibold text-bg transition-transform hover:scale-105"
        >
          Get in touch
        </Link>
      </div>

      {/* more posts */}
      {others.length > 0 && (
        <div className="mt-14">
          <h2 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-fg-faint">
            Keep reading
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/blog/${o.slug}`}
                className="group rounded-2xl glass p-5 transition-all duration-400 hover:-translate-y-1 hover:border-accent/30"
              >
                <p className="text-[11px] text-fg-faint">{formatDate(o.date)}</p>
                <p className="mt-1.5 text-pretty text-[14.5px] font-semibold leading-snug transition-colors group-hover:text-accent">
                  {o.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
