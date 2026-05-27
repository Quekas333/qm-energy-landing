"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/*
 * TODO: Reemplazar cada <BrandLogo> con el SVG oficial de la marca.
 * Fuentes recomendadas: web oficial de cada fabricante o seeklogo.com
 * Specs: SVG limpio, viewBox apropiado, colores de marca originales.
 * Los logos deben ir en /public/brands/<nombre>.svg
 *
 * Logos pendientes:
 *   - LONGi    → /public/brands/longi.svg
 *   - JA Solar → /public/brands/ja-solar.svg
 *   - Trina    → /public/brands/trina-solar.svg
 *   - Huawei   → /public/brands/huawei.svg
 *   - Growatt  → /public/brands/growatt.svg
 *   - SunGrow  → /public/brands/sungrow.svg
 */

const brands = [
  {
    name: "LONGi",
    tagline: "Paneles",
    color: "#E8000D",
    letterSpacing: "-0.05em",
  },
  {
    name: "JA Solar",
    tagline: "Paneles",
    color: "#003087",
    letterSpacing: "-0.03em",
  },
  {
    name: "Trina Solar",
    tagline: "Paneles",
    color: "#FF6B00",
    letterSpacing: "-0.03em",
  },
  {
    name: "Huawei",
    tagline: "Inversores",
    color: "#CF0A2C",
    letterSpacing: "-0.02em",
  },
  {
    name: "Growatt",
    tagline: "Inversores",
    color: "#00A850",
    letterSpacing: "-0.03em",
  },
  {
    name: "SunGrow",
    tagline: "Inversores",
    color: "#1B5FA8",
    letterSpacing: "-0.03em",
  },
];

function BrandLogo({
  name,
  tagline,
  color,
  letterSpacing,
  delay,
}: {
  name: string;
  tagline: string;
  color: string;
  letterSpacing: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-1 group cursor-default select-none"
    >
      <span
        className="font-display text-xl transition-all duration-400 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100"
        style={{
          color,
          letterSpacing,
          fontSize: "clamp(14px, 1.4vw, 20px)",
          lineHeight: 1,
        }}
      >
        {name}
      </span>
      <span className="text-[9px] text-[#3F3F46] uppercase tracking-[0.15em] opacity-0 group-hover:opacity-60 transition-opacity duration-300">
        {tagline}
      </span>
    </motion.div>
  );
}

export default function BrandTrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <section className="border-y border-[#1F1F23] py-10 bg-[#0A0A0B]" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-[#71717A] mb-8"
          style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase" }}
        >
          Trabajamos con marcas tier 1
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {isInView &&
            brands.map((brand, i) => (
              <BrandLogo
                key={brand.name}
                {...brand}
                delay={0.05 * i}
              />
            ))}
        </motion.div>
      </div>
    </section>
  );
}
