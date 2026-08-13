"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useIsClient } from "@/lib/use-is-client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { profile } from "@/lib/data";

/**
 * A draggable lanyard badge. The badge hangs from two anchor points on a
 * cord; dragging it swings the badge on a damped angular spring, and the
 * cord re-draws as a pair of quadratic curves that follow the clip.
 *
 * Implemented with pointer events + framer-motion springs (no WebGL), so it
 * stays light, works on mobile, and never blocks first paint.
 */

const CORD_LEN = 132; // px from anchor bar to the clip
const ANCHOR_SPREAD = 26; // half-distance between the two cord anchors
const W = 300; // svg viewport width
const H = 470; // svg viewport height
const CX = W / 2;

export default function Lanyard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const mounted = useIsClient();

  // angle in radians; 0 = hanging straight down
  const angle = useMotionValue(0);
  const swing = useSpring(angle, {
    stiffness: 42,
    damping: 5.5,
    mass: 1.1,
    restDelta: 0.0005,
  });

  const deg = useTransform(swing, (a) => (a * 180) / Math.PI);

  // clip position follows the angle
  const clipX = useTransform(swing, (a) => CX + CORD_LEN * Math.sin(a));
  const clipY = useTransform(swing, (a) => CORD_LEN * Math.cos(a));

  const leftPath = useTransform([clipX, clipY], ([x, y]: number[]) => {
    const ax = CX - ANCHOR_SPREAD;
    return `M ${ax} 0 Q ${ax + (x - ax) * 0.35} ${y * 0.72} ${x} ${y}`;
  });
  const rightPath = useTransform([clipX, clipY], ([x, y]: number[]) => {
    const ax = CX + ANCHOR_SPREAD;
    return `M ${ax} 0 Q ${ax + (x - ax) * 0.35} ${y * 0.72} ${x} ${y}`;
  });

  // gentle idle breeze so the badge is never perfectly still
  useEffect(() => {
    if (dragging) return;
    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.014;
      const idle = Math.sin(t) * 0.028 + Math.sin(t * 0.43) * 0.016;
      angle.set(idle);
      raf = requestAnimationFrame(tick);
    };
    const timer = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 900);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [dragging, angle]);

  function pointerAngle(clientX: number, clientY: number) {
    const el = wrapRef.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const scale = r.width / W;
    const px = (clientX - r.left) / scale;
    const py = (clientY - r.top) / scale;
    const a = Math.atan2(px - CX, Math.max(py, 12));
    // clamp so it can't swing past horizontal
    return Math.max(-1.15, Math.min(1.15, a));
  }

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto mb-12 w-[240px] select-none sm:w-[280px]"
      style={{ touchAction: "none" }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full overflow-visible"
        aria-hidden
      >
        <defs>
          <linearGradient id="cord" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* anchor bar */}
        <rect
          x={CX - ANCHOR_SPREAD - 10}
          y={-4}
          width={ANCHOR_SPREAD * 2 + 20}
          height={7}
          rx={3.5}
          fill="rgb(var(--line) / 0.35)"
        />

        {/* cords */}
        <motion.path
          d={leftPath}
          stroke="url(#cord)"
          strokeWidth={3.4}
          fill="none"
          strokeLinecap="round"
        />
        <motion.path
          d={rightPath}
          stroke="url(#cord)"
          strokeWidth={3.4}
          fill="none"
          strokeLinecap="round"
        />

        {/* metal clip */}
        <motion.g style={{ x: clipX, y: clipY }}>
          <rect
            x={-7}
            y={-4}
            width={14}
            height={18}
            rx={4}
            fill="rgb(var(--line) / 0.45)"
          />
          <rect x={-4} y={0} width={8} height={7} rx={2} fill="var(--bg)" />
        </motion.g>
      </svg>

      {/* badge — rotates about the anchor bar */}
      <motion.div
        style={{
          rotate: deg,
          originX: 0.5,
          originY: 0,
          pointerEvents: "none",
        }}
        className="absolute inset-0"
        onPointerDown={(e) => {
          (e.target as Element).setPointerCapture?.(e.pointerId);
          setDragging(true);
          angle.jump?.(angle.get());
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          angle.set(pointerAngle(e.clientX, e.clientY));
        }}
        onPointerUp={() => {
          setDragging(false);
          angle.set(0);
        }}
        onPointerCancel={() => {
          setDragging(false);
          angle.set(0);
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="absolute left-1/2 -translate-x-1/2"
          style={{ top: `${(CORD_LEN / H) * 100}%`, pointerEvents: "auto" }}
        >
          <div
            className={`relative cursor-grab active:cursor-grabbing ${
              dragging ? "cursor-grabbing" : ""
            }`}
          >
            {/* glow */}
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-accent/25 blur-2xl" />

            <div className="w-[168px] overflow-hidden rounded-[1.4rem] border border-[rgb(var(--line)/0.14)] bg-[rgb(var(--surface)/var(--surface-a))] backdrop-blur-xl shadow-2xl shadow-black/30 sm:w-[190px]">
              {/* clip slot */}
              <div className="flex justify-center pt-2.5">
                <div className="h-1.5 w-12 rounded-full bg-[rgb(var(--line)/0.25)]" />
              </div>

              <div className="px-3 pb-3 pt-2.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-b from-accent/25 via-transparent to-accent-2/20">
                  <Image
                    src="/portrait-cutout.png"
                    alt={profile.name}
                    fill
                    sizes="190px"
                    className="object-cover object-top"
                  />
                  <div className="holo-sheen pointer-events-none absolute inset-0 opacity-40" />
                </div>

                <div className="mt-3 text-center">
                  <span className="inline-block rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Full Stack
                  </span>
                  <p className="mt-2 text-[12.5px] font-semibold leading-tight tracking-tight">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-[10px] text-fg-faint">
                    CSE · University of Moratuwa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <p className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] text-fg-faint opacity-70">
        drag the badge
      </p>
    </div>
  );
}
