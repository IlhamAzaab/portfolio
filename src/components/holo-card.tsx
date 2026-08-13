"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { profile } from "@/lib/data";

/**
 * The holographic ID card. Tilts in 3D toward the cursor, with a rainbow
 * foil border and a sheen that sweeps across the surface as it moves.
 */
export default function HoloCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const spring = { stiffness: 150, damping: 18, mass: 0.6 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);

  const rotateY = useTransform(sx, [0, 1], [16, -16]);
  const rotateX = useTransform(sy, [0, 1], [-14, 14]);
  const glareX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"]);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  function onLeave() {
    setHovering(false);
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <div
      className="relative"
      style={{ perspective: "1200px" }}
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={onLeave}
    >
      {/* ambient glow behind the card */}
      <motion.div
        aria-hidden
        animate={{ opacity: hovering ? 0.85 : 0.5, scale: hovering ? 1.06 : 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="holo-border absolute inset-6 -z-10 rounded-[2.5rem] blur-[46px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 60, rotateX: -18, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="animate-float relative"
      >
        {/* rainbow foil frame */}
        <div className="holo-border rounded-[2rem] p-[5px] shadow-2xl shadow-black/40">
          <div className="relative overflow-hidden rounded-[1.7rem] bg-[#0b0b12]">
            {/* portrait */}
            <div className="relative aspect-[3/4] w-[270px] sm:w-[310px] lg:w-[336px]">
              <div className="absolute inset-0 bg-gradient-to-b from-[#141422] via-[#0d0d18] to-[#07070c]" />

              {/* subtle radial spotlight behind the subject */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 55% at 50% 42%, rgba(124,92,255,0.35) 0%, transparent 70%)",
                }}
              />

              <Image
                src="/portrait-cutout.png"
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 640px) 270px, 336px"
                className="object-cover object-top drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)]"
                style={{ transform: "translateZ(40px)" }}
              />

              {/* holographic sheen sweeping over the surface */}
              <div className="holo-sheen pointer-events-none absolute inset-0 opacity-60" />

              {/* cursor-following glare */}
              <motion.div
                aria-hidden
                style={{
                  background: `radial-gradient(240px circle at ${glareX.get()} ${glareY.get()}, rgba(255,255,255,0.28), transparent 65%)`,
                  opacity: hovering ? 1 : 0,
                }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              />

              {/* name plate */}
              <div
                className="absolute inset-x-0 top-0 p-5"
                style={{ transform: "translateZ(60px)" }}
              >
                <p className="text-center text-[26px] font-semibold leading-tight tracking-tight text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                  {profile.name}
                </p>
                <p className="mt-1 text-center text-[10.5px] font-medium uppercase tracking-[0.22em] text-white/60">
                  CSE · Moratuwa
                </p>
              </div>

              {/* bottom fade + contact chip */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

              <div
                className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2"
                style={{ transform: "translateZ(70px)" }}
              >
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-2.5 py-1.5 backdrop-blur-md ring-1 ring-white/15">
                  <span className="animate-pulse-ring h-2 w-2 rounded-full bg-emerald-400" />
                  <div className="leading-none">
                    <p className="text-[11px] font-medium text-white/90">
                      @{profile.githubHandle}
                    </p>
                    <p className="mt-0.5 text-[9px] text-emerald-300/90">
                      Open to opportunities
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-black transition-transform duration-300 hover:scale-105"
                >
                  <MessageCircle className="h-3 w-3" strokeWidth={2.4} />
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* card edge shadow for depth */}
        <div
          aria-hidden
          className="absolute -bottom-6 left-1/2 h-8 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/50 blur-2xl dark:bg-black/70"
          style={{ transform: "translateZ(-40px) translateX(-50%)" }}
        />
      </motion.div>
    </div>
  );
}
