"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ChevronDown, TrendingUp } from "lucide-react";
import Image from "next/image";

const WA_NUMBER = "524614021579";
const WA_MSG = "Hola, vi su página. Les mando foto de mi recibo de CFE para el diagnóstico gratuito.";

// ~15,000 negocios en Celaya × $4,500 MXN/mes promedio ≈ $67.5M/mes → $26.19/seg
const RATE_PER_SEC = 26.19;
const UPDATE_MS = 50;

// kWh generados los últimos 7 días — datos mock para demo del dashboard
const SPARK_DATA = [38, 44, 41, 55, 49, 62, 47];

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
    const interval = setInterval(() => setValue((v) => v + increment), UPDATE_MS);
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
      className="fixed top-20 right-5 z-30 hidden xl:block bg-[#111114]/90 backdrop-blur-md border border-[#1F1F23] rounded-xl px-4 py-3 text-right shadow-[0_4px_24px_rgba(0,0,0,0.6)] hover:border-[rgba(34,224,125,0.3)] transition-colors duration-300"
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

function MonitoringCard() {
  const W = 240, H = 44;
  const max = Math.max(...SPARK_DATA);
  const min = Math.min(...SPARK_DATA);
  const range = max - min || 1;

  const pts = SPARK_DATA.map((v, i) =>
    `${(i / (SPARK_DATA.length - 1)) * W},${H - ((v - min) / range) * (H - 8) - 4}`
  ).join(" ");

  const lastX = W;
  const lastY = H - ((SPARK_DATA[SPARK_DATA.length - 1] - min) / range) * (H - 8) - 4;

  return (
    <div className="bg-[#111114]/80 backdrop-blur-xl border border-[rgba(255,255,255,0.08)] rounded-2xl p-6 shadow-[0_24px_64px_rgba(0,0,0,0.7)] w-full max-w-[320px] hover:border-[rgba(34,224,125,0.2)] transition-colors duration-500">
      {/* Status header */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs font-mono-numbers text-[#71717A] tracking-wider">
          Sistema #2026-047
        </span>
        <span className="flex items-center gap-1.5 text-xs text-[#22E07D] font-medium">
          <span className="w-2 h-2 bg-[#22E07D] rounded-full animate-pulse" />
          OPERANDO
        </span>
      </div>

      {/* Metrics */}
      <div className="space-y-2.5 mb-5">
        <div className="flex justify-between items-center py-1">
          <span className="text-xs text-[#71717A]">Generación hoy</span>
          <span className="text-sm font-mono-numbers text-[#F4F4F5]">47.2 kWh</span>
        </div>
        <div className="flex justify-between items-center bg-[rgba(34,224,125,0.06)] rounded-lg px-3 py-2.5 border border-[rgba(34,224,125,0.1)]">
          <span className="text-xs text-[#A1A1AA] flex items-center gap-1.5">
            <TrendingUp size={11} className="text-[#22E07D]" />
            Ahorro este mes
          </span>
          <span className="text-sm font-mono-numbers text-[#22E07D] font-semibold">
            $5,840 MXN
          </span>
        </div>
        <div className="flex justify-between items-center py-1">
          <span className="text-xs text-[#71717A]">CO₂ evitado</span>
          <span className="text-sm font-mono-numbers text-[#F4F4F5]">312 kg</span>
        </div>
        <div className="flex justify-between items-center py-1">
          <span className="text-xs text-[#71717A]">Eficiencia del sistema</span>
          <span className="text-sm font-mono-numbers text-[#F4F4F5]">94%</span>
        </div>
      </div>

      {/* Sparkline */}
      <div className="border-t border-[#1F1F23] pt-4">
        <p className="text-[10px] text-[#71717A] mb-3 tracking-wide uppercase">
          Generación — últimos 7 días
        </p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          preserveAspectRatio="none"
          style={{ height: 44 }}
        >
          <defs>
            <linearGradient id="sparkArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22E07D" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#22E07D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon
            points={`0,${H} ${pts} ${W},${H}`}
            fill="url(#sparkArea)"
          />
          <polyline
            points={pts}
            fill="none"
            stroke="#22E07D"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={lastX} cy={lastY} r="3.5" fill="#22E07D" />
        </svg>
        <div className="flex justify-between mt-2">
          {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
            <span key={i} className="text-[9px] text-[#3F3F46] font-mono-numbers">
              {d}
            </span>
          ))}
        </div>
      </div>

      <p className="text-[10px] text-[#71717A] mt-4 text-center tracking-wide">
        Monitoreo en tiempo real · App incluida
      </p>
    </div>
  );
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG)}`;

  return (
    <section id="inicio" className="relative min-h-screen flex flex-col overflow-hidden">

      {/* Layer 0: Background photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero/solar-panels-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
        />
      </div>

      {/* Layer 1: Base dark overlay */}
      <div className="absolute inset-0 z-10 bg-[#0A0A0B]/78" />

      {/* Layer 2: Directional gradient — mobile top→bottom, desktop left→right */}
      <div
        className="absolute inset-0 z-10 hidden lg:block"
        style={{ background: "linear-gradient(to right, #0A0A0B 0%, rgba(10,10,11,0.88) 38%, rgba(10,10,11,0.35) 100%)" }}
      />
      <div
        className="absolute inset-0 z-10 lg:hidden"
        style={{ background: "linear-gradient(to bottom, rgba(10,10,11,0.6) 0%, transparent 45%, rgba(10,10,11,0.5) 100%)" }}
      />

      {/* Layer 3: Bottom fade → merges with next section */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent" />

      {/* Layer 4: Subtle green glow bloom */}
      <div
        className="absolute left-[-80px] top-1/2 -translate-y-1/2 z-10 pointer-events-none
                   w-[700px] h-[700px] rounded-full bg-[#22E07D] blur-[130px]"
        style={{ opacity: 0.045 }}
      />

      {/* Fixed live CFE counter — desktop only */}
      {mounted && <LiveCounter />}

      {/* Main content */}
      <div className="relative z-20 flex flex-col justify-center flex-1 max-w-[1200px] mx-auto w-full px-6 pt-28 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: headline + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Tagline badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full
                         border border-[rgba(34,224,125,0.3)]
                         bg-[rgba(17,17,20,0.75)] backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-[#22E07D] pulse-green" />
              <span className="text-[#22E07D] text-xs sm:text-sm font-medium tracking-wide">
                Sin paneles innecesarios. Sin promesas falsas. Solo ingeniería real.
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-display text-[clamp(2.8rem,9vw,6.5rem)] text-[#F4F4F5] mb-6"
              style={{
                textShadow: "0 0 100px rgba(34, 224, 125, 0.4), 0 4px 40px rgba(0, 0, 0, 0.8)",
              }}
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
              className="text-xl text-[#F4F4F5] mb-10 leading-relaxed max-w-[500px]"
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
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
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <MessageCircle size={18} />
                Escríbenos por WhatsApp — 461 402 1579
              </a>
            </motion.div>

            {/* Urgency nudge */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.6 }}
              className="mt-6 flex items-center gap-2 text-sm text-[#F4F4F5]/70"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}
            >
              <span className="bolt-pulse text-[#22E07D]">⚡</span>
              Cada mes que esperas es dinero que le regalas a CFE
            </motion.p>
          </motion.div>

          {/* Right: mock monitoring dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <MonitoringCard />
          </motion.div>

        </div>
      </div>

      {/* Bottom certified badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[rgba(17,17,20,0.8)] backdrop-blur-md border border-[#1F1F23]">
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
