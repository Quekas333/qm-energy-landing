"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingDown, TrendingUp, ArrowRight } from "lucide-react";

export default function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-[#0A0A0B] py-24 px-6 border-t border-[rgba(255,255,255,0.05)]">
      <div className="max-w-[1200px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-[#22E07D] text-sm uppercase tracking-[0.2em] mb-4">
            Impacto real
          </p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-white">
            EL CAMBIO EN TU FACTURA.
          </h2>
        </motion.div>

        <div className="relative flex flex-col md:flex-row items-stretch gap-0">
          {/* BEFORE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 1.1, type: "spring", stiffness: 70, damping: 16 }}
            className="flex-1 bg-[#111111] border border-[rgba(255,59,59,0.2)] rounded-2xl md:rounded-r-none p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="px-3 py-1 rounded-full bg-[rgba(255,59,59,0.15)] border border-[rgba(255,59,59,0.3)]">
                <span className="text-[#ff3b3b] text-xs font-bold uppercase tracking-widest">
                  ANTES
                </span>
              </div>
              <TrendingUp size={20} className="text-[#ff3b3b]" />
            </div>

            {/* Mock CFE bill */}
            <div className="bg-[#0A0A0B] rounded-xl p-5 border border-[rgba(255,59,59,0.15)] mb-6">
              <div className="flex justify-between items-center mb-3 pb-3 border-b border-[rgba(255,255,255,0.06)]">
                <div>
                  <p className="text-[#555] text-xs uppercase tracking-widest">
                    CFE — Tarifa GDMTO
                  </p>
                  <p className="text-[#a0a0a0] text-sm">Cargo por energía</p>
                </div>
                <div className="text-right">
                  <p className="text-[#a0a0a0] text-xs">Bimestral</p>
                  <p className="text-white font-mono font-bold">$11,500.00</p>
                </div>
              </div>

              <div className="space-y-1.5">
                {[
                  ["Cargo fijo", "$450.00"],
                  ["Cargo por demanda", "$2,400.00"],
                  ["Cargo por energía", "$8,650.00"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-[#555]">{label}</span>
                    <span className="font-mono text-[#a0a0a0]">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <ul className="space-y-2">
              {[
                "Tarifa creciente cada año",
                "Sin control sobre el costo",
                "Margen del negocio afectado",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[#a0a0a0] text-sm">
                  <span className="text-[#ff3b3b]">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Arrow divider */}
          <div className="flex items-center justify-center py-4 md:py-0 z-10">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="w-12 h-12 rounded-full bg-[#111111] border border-[rgba(0,255,136,0.3)] flex items-center justify-center shadow-[0_0_20px_rgba(0,255,136,0.15)]"
            >
              <ArrowRight size={20} className="text-[#22E07D]" />
            </motion.div>
          </div>

          {/* AFTER */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 1.1, type: "spring", stiffness: 70, damping: 16 }}
            className="flex-1 bg-[#111111] border border-[rgba(0,255,136,0.25)] rounded-2xl md:rounded-l-none p-8 md:p-10 shadow-[0_0_40px_rgba(0,255,136,0.06)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="px-3 py-1 rounded-full bg-[rgba(0,255,136,0.12)] border border-[rgba(0,255,136,0.3)]">
                <span className="text-[#22E07D] text-xs font-bold uppercase tracking-widest">
                  DESPUÉS
                </span>
              </div>
              <TrendingDown size={20} className="text-[#22E07D]" />
            </div>

            {/* New mock bill */}
            <div className="bg-[#0A0A0B] rounded-xl p-5 border border-[rgba(0,255,136,0.15)] mb-6">
              <div className="flex justify-between items-center mb-3 pb-3 border-b border-[rgba(255,255,255,0.06)]">
                <div>
                  <p className="text-[#555] text-xs uppercase tracking-widest">
                    CFE — Tarifa GDMTO
                  </p>
                  <p className="text-[#a0a0a0] text-sm">Solo cobros fijos</p>
                </div>
                <div className="text-right">
                  <p className="text-[#a0a0a0] text-xs">Bimestral</p>
                  <p className="text-[#22E07D] font-mono font-bold text-xl">
                    $2,300.00
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                {[
                  ["Cargo fijo", "$450.00"],
                  ["Cargo por demanda", "$1,850.00"],
                  ["Cargo por energía", "$0.00 ✓"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-[#555]">{label}</span>
                    <span className="font-mono text-[#a0a0a0]">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {[
                "80% de ahorro real en consumo",
                "Generación visible en app",
                "Cobros fijos conocidos y estables",
                "Retorno de inversión: ~28 meses (ejemplo con recibo de $8,000/mes)",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[#e0e0e0] text-sm">
                  <span className="text-[#22E07D]">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Savings badge */}
            <div className="bg-[rgba(0,255,136,0.08)] border border-[rgba(0,255,136,0.2)] rounded-xl px-4 py-3 text-center">
              <p className="text-[#22E07D] font-bold text-2xl glow-green-text">
                $5,600 MXN/mes
              </p>
              <p className="text-[#a0a0a0] text-sm">de ahorro mensual estimado — ejemplo con recibo de $8,000/mes</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
