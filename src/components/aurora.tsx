"use client";

/**
 * Ambient animated background: drifting aurora blobs + a fine dot grid.
 * Purely decorative, GPU-composited, and inert to pointer events.
 */
export default function Aurora() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* dot grid */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.25]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(var(--line) / 0.35) 1px, transparent 0)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
        }}
      />

      {/* aurora blobs */}
      <div
        className="animate-aurora absolute -top-[22%] -left-[14%] h-[62vh] w-[62vh] rounded-full blur-[110px] opacity-40 dark:opacity-55"
        style={{
          background:
            "radial-gradient(circle, var(--accent-2) 0%, transparent 68%)",
          animationDelay: "0s",
        }}
      />
      <div
        className="animate-aurora absolute -top-[10%] right-[-16%] h-[58vh] w-[58vh] rounded-full blur-[120px] opacity-35 dark:opacity-50"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 68%)",
          animationDelay: "-7s",
        }}
      />
      <div
        className="animate-aurora absolute top-[42%] left-[38%] h-[46vh] w-[46vh] rounded-full blur-[130px] opacity-25 dark:opacity-35"
        style={{
          background:
            "radial-gradient(circle, var(--accent-3) 0%, transparent 70%)",
          animationDelay: "-14s",
        }}
      />

      {/* vignette to keep text legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% 0%, transparent 40%, var(--bg) 100%)",
        }}
      />
    </div>
  );
}
