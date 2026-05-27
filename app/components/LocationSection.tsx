"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Guanajuato state coordinates in mexico-map.png pixel space (1500x997)
// Calculated from geographic bounds: lon(-118.4 to -86.7), lat(32.7 to 14.5)
const GUANAJUATO =
  "M 780,610 L 812,594 L 844,589 L 877,610 L 881,642 " +
  "L 867,679 L 849,690 L 821,695 L 789,674 L 780,647 Z";

const CELAYA_X = 831;
const CELAYA_Y = 663;

export default function LocationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative bg-[#060606] py-24 px-6 overflow-hidden border-t border-[rgba(255,255,255,0.04)]">
      {/* Scan-line overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,136,0.008) 3px, rgba(0,255,136,0.008) 4px)",
        }}
      />

      <div className="relative z-20 max-w-[1100px] mx-auto" ref={ref}>
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative flex-shrink-0 w-full max-w-[500px]"
          >
            {/* Ambient glow behind map */}
            <div className="absolute inset-0 bg-[#7000b0] opacity-[0.05] blur-3xl rounded-full scale-110 pointer-events-none" />

            {/* Wrapper to stack map + overlay */}
            <div className="relative w-full">
              {/* Mexico map PNG — inverted so it shows white outlines on dark bg */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mexico-map.png"
                alt="Mapa de México"
                className="w-full"
                style={{ filter: "invert(1) opacity(0.45)" }}
              />

              {/* SVG overlay — viewBox matches the 1500×997 image exactly */}
              <svg
                viewBox="0 0 1500 997"
                className="absolute inset-0 w-full h-full"
                style={{ pointerEvents: "none" }}
              >
                <defs>
                  <filter id="purpleGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="14" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <radialGradient id="guanaFill" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#9b30d0" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#4b0082" stopOpacity="0.6" />
                  </radialGradient>
                </defs>

                {/* Guanajuato state — dark purple glow */}
                <path
                  d={GUANAJUATO}
                  fill="url(#guanaFill)"
                  stroke="#cc55ff"
                  strokeWidth="4"
                  filter="url(#purpleGlow)"
                >
                  <animate attributeName="opacity" values="0.75;1;0.75" dur="2.8s" repeatCount="indefinite" />
                </path>

                {/* Celaya pulse rings */}
                <circle cx={CELAYA_X} cy={CELAYA_Y} r="28" fill="#cc55ff" opacity="0">
                  <animate attributeName="r" values="28;72" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.45;0" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx={CELAYA_X} cy={CELAYA_Y} r="28" fill="#cc55ff" filter="url(#dotGlow)" />

                {/* Celaya label */}
                <text
                  x={CELAYA_X + 38}
                  y={CELAYA_Y + 22}
                  fill="#dd88ff"
                  fontSize="64"
                  fontFamily="monospace"
                  fontWeight="bold"
                  opacity="0.95"
                >
                  Celaya
                </text>
              </svg>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(0,255,136,0.25)] bg-[rgba(0,255,136,0.05)] w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22E07D] pulse-green" />
              <span className="text-[#22E07D] text-xs tracking-widest uppercase">
                Orgullosamente del Bajío
              </span>
            </div>

            <h2 className="font-display text-[clamp(3rem,7vw,5rem)] leading-[0.95] text-white tracking-tight">
              CELAYA,
              <br />
              <span className="text-[#22E07D] glow-green-text">GUANAJUATO.</span>
            </h2>

            <p className="text-[#a0a0a0] text-lg leading-relaxed max-w-[400px]">
              El corazón del Bajío.
              <br />
              <span className="text-white font-medium">
                Instalamos donde el sol trabaja duro.
              </span>
            </p>

            <div className="h-px bg-gradient-to-r from-[rgba(0,255,136,0.3)] to-transparent w-2/3" />

            <div>
              <p className="text-[#555] text-xs uppercase tracking-[0.2em] mb-1">
                Área de servicio
              </p>
              <p className="text-[#a0a0a0] text-base">Celaya y ciudades cercanas</p>
            </div>

            {/* Decorative scan lines */}
            <div className="flex flex-col gap-1.5 mt-1">
              {[80, 60, 40, 25].map((w, i) => (
                <div
                  key={i}
                  className="h-px bg-[#22E07D]"
                  style={{ opacity: 0.12 + i * 0.04, width: `${w}%` }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
