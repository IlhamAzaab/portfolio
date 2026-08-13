"use client";

import { motion } from "framer-motion";

/**
 * Hand-drawn, CSS/SVG-only product mockups — one per project. Beats a
 * placeholder screenshot, animates on hover, and costs nothing to load.
 */

function Frame({
  children,
  accent,
}: {
  children: React.ReactNode;
  accent: string;
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, ${accent} 26%, transparent), transparent 65%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--line)/0.12) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--line)/0.12) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      {children}
    </div>
  );
}

/* ---------------- Meezo: phone + live route map ---------------- */
function MeezoPreview({ accent, hideBadge }: { accent: string; hideBadge?: boolean }) {
  return (
    <Frame accent={accent}>
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* road network */}
        <g stroke={accent} strokeOpacity="0.28" strokeWidth="1.4" fill="none">
          <path d="M-10 130 L120 96 L200 118 L340 84" />
          <path d="M40 -10 L64 70 L48 190" />
          <path d="M240 -10 L216 78 L262 190" />
          <path d="M-10 60 L110 44 L230 62 L340 40" />
        </g>
        {/* active route */}
        <motion.path
          d="M52 148 C 96 128, 118 96, 168 92 S 236 68, 268 44"
          fill="none"
          stroke={accent}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="6 5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
        {/* moving driver dot */}
        <motion.circle
          r="4.5"
          fill={accent}
          animate={{
            offsetDistance: ["0%", "100%"],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          style={{
            offsetPath:
              "path('M52 148 C 96 128, 118 96, 168 92 S 236 68, 268 44')",
          }}
        />
        <circle cx="52" cy="148" r="5" fill="none" stroke={accent} strokeWidth="1.6" />
        <circle cx="268" cy="44" r="5" fill={accent} fillOpacity="0.4" />
      </svg>

      {/* phone */}
      <div className="absolute bottom-0 left-1/2 h-[74%] w-[86px] -translate-x-1/2 translate-y-3 rounded-t-2xl border border-[rgb(var(--line)/0.2)] bg-[rgb(var(--bg-elev))] p-1.5 shadow-2xl shadow-black/40">
        <div className="h-full w-full overflow-hidden rounded-t-xl bg-[rgb(var(--line)/0.06)]">
          <div className="flex h-3.5 items-center justify-center">
            <span className="h-1 w-6 rounded-full bg-[rgb(var(--line)/0.3)]" />
          </div>
          <div
            className="mx-1.5 h-9 rounded-md"
            style={{ background: `${accent}33` }}
          />
          <div className="mt-1.5 space-y-1 px-1.5">
            <span className="block h-1.5 w-full rounded-full bg-[rgb(var(--line)/0.2)]" />
            <span className="block h-1.5 w-3/4 rounded-full bg-[rgb(var(--line)/0.14)]" />
            <span
              className="mt-2 block h-4 w-full rounded-md"
              style={{ background: accent, opacity: 0.85 }}
            />
          </div>
        </div>
      </div>

      {/* live badge */}
      <div hidden={hideBadge} className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        LIVE
      </div>
    </Frame>
  );
}

/* ---------------- Sed Lex: legislative diff ---------------- */
function SedLexPreview({ accent }: { accent: string }) {
  const rows = [
    { w: "82%", type: "same" },
    { w: "64%", type: "del" },
    { w: "74%", type: "add" },
    { w: "58%", type: "same" },
    { w: "88%", type: "add" },
    { w: "48%", type: "same" },
  ];
  return (
    <Frame accent={accent}>
      <div className="absolute inset-0 grid grid-cols-2 gap-2 p-4">
        {[0, 1].map((col) => (
          <div
            key={col}
            className="rounded-lg border border-[rgb(var(--line)/0.12)] bg-[rgb(var(--bg-elev))]/60 p-2 backdrop-blur-sm"
          >
            <div className="mb-2 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--line)/0.3)]" />
              <span className="h-1 w-8 rounded-full bg-[rgb(var(--line)/0.22)]" />
              <span className="ml-auto text-[7px] font-mono text-fg-faint">
                v{col === 0 ? "1978" : "2024"}
              </span>
            </div>
            <div className="space-y-[5px]">
              {rows.map((r, i) => {
                const hidden =
                  (col === 0 && r.type === "add") ||
                  (col === 1 && r.type === "del");
                const color =
                  r.type === "add"
                    ? "#34d399"
                    : r.type === "del"
                    ? "#f87171"
                    : "rgb(var(--line)/0.2)";
                return (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, x: col === 0 ? -8 : 8 }}
                    whileInView={{ opacity: hidden ? 0.12 : 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.06 * i, duration: 0.5 }}
                    className="block h-[5px] rounded-full"
                    style={{ width: r.w, background: color }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-2.5 py-1 text-[8.5px] font-mono text-white/80 backdrop-blur">
        provision-level diff
      </div>
    </Frame>
  );
}

/* ---------------- BrightBuy: storefront grid ---------------- */
function BrightBuyPreview({ accent }: { accent: string }) {
  return (
    <Frame accent={accent}>
      <div className="absolute inset-0 p-4">
        <div className="mb-2 flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded-[4px]"
            style={{ background: accent }}
          />
          <span className="h-1.5 w-12 rounded-full bg-[rgb(var(--line)/0.25)]" />
          <span className="ml-auto h-3 w-3 rounded-full bg-[rgb(var(--line)/0.18)]" />
          <span className="h-3 w-3 rounded-full bg-[rgb(var(--line)/0.18)]" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i, duration: 0.45 }}
              className="rounded-md border border-[rgb(var(--line)/0.1)] bg-[rgb(var(--bg-elev))]/70 p-1.5 backdrop-blur-sm"
            >
              <div
                className="mb-1 h-7 rounded-[4px]"
                style={{
                  background: `linear-gradient(135deg, ${accent}44, transparent)`,
                }}
              />
              <span className="block h-1 w-full rounded-full bg-[rgb(var(--line)/0.2)]" />
              <span
                className="mt-1 block h-1 w-2/3 rounded-full"
                style={{ background: `${accent}99` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- MediPulse: vitals waveform ---------------- */
function MediPulsePreview({ accent, hideBadge }: { accent: string; hideBadge?: boolean }) {
  const ecg =
    "M0 60 L34 60 L42 60 L48 34 L54 86 L60 60 L92 60 L100 60 L106 34 L112 86 L118 60 L150 60 L158 60 L164 34 L170 86 L176 60 L210 60 L218 60 L224 34 L230 86 L236 60 L272 60 L280 60 L286 34 L292 86 L298 60 L330 60";
  return (
    <Frame accent={accent}>
      <svg viewBox="0 0 320 120" className="absolute inset-0 h-full w-full">
        <motion.path
          d={ecg}
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
        <motion.path
          d={ecg}
          fill="none"
          stroke={accent}
          strokeWidth="6"
          strokeOpacity="0.18"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </svg>

      <div className="absolute inset-x-3 bottom-3 flex gap-1.5">
        {[
          { l: "HR", v: "78" },
          { l: "SpO₂", v: "98%" },
          { l: "BP", v: "118/76" },
        ].map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i + 0.5, duration: 0.5 }}
            className="flex-1 rounded-md border border-[rgb(var(--line)/0.12)] bg-[rgb(var(--bg-elev))]/70 px-2 py-1.5 backdrop-blur-sm"
          >
            <p className="text-[7.5px] uppercase tracking-wider text-fg-faint">
              {s.l}
            </p>
            <p
              className="font-mono text-[11px] font-semibold"
              style={{ color: accent }}
            >
              {s.v}
            </p>
          </motion.div>
        ))}
      </div>

      <div hidden={hideBadge} className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: accent }} />
        STREAMING
      </div>
    </Frame>
  );
}

export default function ProjectPreview({
  slug,
  accent,
  hideBadge = false,
}: {
  slug: string;
  accent: string;
  /** suppress the corner status pill (avoids colliding with the modal close button) */
  hideBadge?: boolean;
}) {
  switch (slug) {
    case "meezo":
      return <MeezoPreview accent={accent} hideBadge={hideBadge} />;
    case "sed-lex":
      return <SedLexPreview accent={accent} />;
    case "brightbuy":
      return <BrightBuyPreview accent={accent} />;
    case "medipulse":
      return <MediPulsePreview accent={accent} hideBadge={hideBadge} />;
    default:
      return <Frame accent={accent}>{null}</Frame>;
  }
}
