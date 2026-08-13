"use client";

const items = [
  "React Native",
  "PostgreSQL",
  "Node.js",
  "Machine Learning",
  "Socket.IO",
  "Next.js",
  "Docker",
  "OSRM Routing",
  "Python",
  "AWS",
  "TypeScript",
  "Supabase",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-[rgb(var(--line)/0.08)] py-4">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent"
        aria-hidden
      />
      <div className="animate-marquee flex w-max items-center gap-8">
        {row.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-8">
            <span className="text-[13px] font-medium uppercase tracking-[0.2em] text-fg-faint">
              {t}
            </span>
            <span className="h-1 w-1 rounded-full bg-accent/50" />
          </span>
        ))}
      </div>
    </div>
  );
}
