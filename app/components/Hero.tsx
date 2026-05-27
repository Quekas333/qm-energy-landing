"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ChevronDown } from "lucide-react";

/*
 * ANIMACIÓN 3D DESACTIVADA — guardada aquí para referencia.
 * El panel Three.js (~600kb bundle) fue reemplazado por gradiente radial CSS.
 * Para restaurar: descomentar el import y el bloque "3D Solar Panel Background".
 *
 * import dynamic from "next/dynamic";
 * const SolarPanel3D = dynamic(() => import("./SolarPanel3D"), { ssr: false });
 *
 * Bloque comentado:
 * <div className="absolute inset-0 flex items-center justify-end">
 *   <div className="w-full md:w-[60%] h-full opacity-80">
 *     {mounted && <SolarPanel3D />}
 *   </div>
 * </div>
 * <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/80 to-transparent" />
 */

const WA_NUMBER = "524611491940";
const WA_MSG = "Hola, quiero mi diagnóstico gratuito de energía solar";

// ~15,000 negocios en Celaya × $4,500 MXN/mes promedio ≈ $67.5M/mes → $26.19/seg
const RATE_PER_SEC = 26.19;
const UPDATE_MS = 50;

function formatDate(): string {
  const now = new Date();
  const months = [
    "enero","febrero","marzo","abril","mayo","junio",
    "julio","agosto","septiembre","octubre","noviembre","diciembre",
  ];
  return `Hoy ${now.getDate()} de ${months[now.getMonth()]}`;
}

function LiveCounter() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const increment = RATE_PER_SEC * (UPDATE_MS / 1000);
    const interval = setInterval(() => {
      setValue((v) => v + increment);
    }, UPDATE_MS);
    return () => clearInterval(interval);
  }, []);

  const formatted = value.toLocaleString("es-MX", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="fixed top-20 right-5 z-30 hidden sm:block bg-[#111114] border border-[#1F1F23] rounded-xl px-4 py-3 text-right shadow-[0_4px_24px_rgba(0,0,0,0.5)] hover:border-[rgba(34,224,125,0.3)] transition-colors duration-300"
    >
      <p className="text-[#A1A1AA] text-xs uppercase tracking-widest mb-1">
        {formatDate()} — negocios en Celaya pagan a CFE
      </p>
      <p className="text-[#22E07D] font-bold text-xl font-mono-numbers">
        ${formatted} MXN
      </p>
      <p className="text-[#71717A] text-xs">y contando… ¿cuándo paras de pagar?</p>
    </motion.div>
  );
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG)}`;

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 50% 35%, rgba(34, 224, 125, 0.08) 0%, #0A0A0B 62%)",
      }}
    >
      {/* Live CFE counter */}
      {mounted && <LiveCounter />}

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center flex-1 max-w-[1200px] mx-auto w-full px-6 pt-24 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[640px]"
        >
          {/* Tagline badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-[rgba(34,224,125,0.25)] bg-[rgba(34,224,125,0.04)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#22E07D] pulse-green" />
            <span className="text-[#22E07D] text-xs sm:text-sm font-medium tracking-wide">
              Sin paneles innecesarios. Sin promesas falsas. Solo ingeniería real.
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display text-[clamp(2.8rem,10vw,7rem)] text-[#F4F4F5] mb-6"
            style={{ textShadow: "0 0 120px rgba(34, 224, 125, 0.06)" }}
          >
            PAGA LO QUE
            <br />
            <span className="text-[#22E07D] glow-green-text glow-pulse-text">
              CONSUMES.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-xl text-[#A1A1AA] mb-10 leading-relaxed max-w-[500px]"
          >
            Nada más. Instalaciones solares honestas en Celaya, Guanajuato.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => document.getElementById("calculadora")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary"
            >
              Calcula tu ahorro
              <ArrowRight size={18} />
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle size={18} />
              Habla con Quekas — 461 149 1940
            </a>
          </motion.div>

          {/* Urgency nudge */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-6 flex items-center gap-2 text-sm text-[#71717A]"
          >
            <span className="bolt-pulse text-[#22E07D]">⚡</span>
            Cada mes que esperas es dinero que le regalas a CFE
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111114] border border-[#1F1F23]">
          <span className="w-2 h-2 rounded-full bg-[#22E07D]" />
          <span className="text-[#A1A1AA] text-sm tracking-wider">
            Ingeniería certificada en operación
          </span>
        </div>
        <ChevronDown className="text-[#71717A] scroll-indicator" size={20} />
      </motion.div>
    </section>
  );
}
