"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, FileText, Wrench } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: MapPin,
    title: "Diagnóstico de ingeniería en planta",
    body: "Visitamos tu nave. Medimos demanda real, perfil de carga y espacio disponible. Sin compromiso.",
    detail: "Visita gratuita · Sin letra chica",
  },
  {
    num: "02",
    icon: FileText,
    title: "Propuesta técnica y financiera",
    body: "Ingeniería de sistema, ROI documentado, cobros fijos CFE explicados. Solo lo que necesitas.",
    detail: "Propuesta en 24–48 hrs",
  },
  {
    num: "03",
    icon: Wrench,
    title: "Instalación e integración industrial",
    body: "Instalación en 1 a 5 días según el tamaño. Material disponible en máximo 15 días tras el anticipo.",
    detail: "Garantía de instalación: 1 año",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="como-funciona"
      className="bg-[#0A0A0B] py-24 px-6 border-t border-[#1F1F23]"
    >
      <div className="max-w-[1200px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="eyebrow mb-4">El proceso</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-[#F4F4F5]">
            ASÍ ES COMO
            <br />
            TRABAJAMOS.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-14 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-[rgba(0,255,136,0.2)] to-transparent" />

          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.2, duration: 0.9, type: "spring", stiffness: 75, damping: 18 }}
                  className="relative flex flex-col items-start md:items-center md:text-center"
                >
                  {/* Step number + icon */}
                  <div className="relative mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#111111] border border-[rgba(0,255,136,0.2)] flex items-center justify-center shadow-[0_0_30px_rgba(0,255,136,0.08)]">
                      <Icon size={24} className="text-[#22E07D]" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#0A0A0A] border border-[rgba(0,255,136,0.3)] flex items-center justify-center">
                      <span className="text-[#22E07D] text-xs font-bold font-mono">
                        {step.num}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-white font-semibold text-xl mb-3 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[#a0a0a0] mb-4 leading-relaxed">{step.body}</p>
                  <div className="px-3 py-1.5 rounded-full bg-[rgba(0,255,136,0.06)] border border-[rgba(0,255,136,0.15)]">
                    <span className="text-[#22E07D] text-xs font-medium">
                      {step.detail}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
