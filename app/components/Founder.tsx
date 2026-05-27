"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, ArrowDown } from "lucide-react";

const credentials = [
  "Ex Líder de Ingeniería en Terra",
  "Instalador certificado",
  "Conocimiento de normativas CFE",
  "Más de 50 instalaciones supervisadas",
  "100% de proyectos entregados",
];

export default function Founder() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="equipo"
      className="bg-[#0A0A0B] py-24 px-6 border-t border-[#1F1F23]"
    >
      <div className="max-w-[1000px] mx-auto" ref={ref}>

        {/* Quote card with founder photo */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, type: "spring", stiffness: 70, damping: 18 }}
          className="relative bg-[#111114] border border-[#1F1F23] rounded-3xl p-10 md:p-16 mb-14 overflow-hidden hover:border-[rgba(34,224,125,0.2)] transition-colors duration-500"
        >
          {/* Green glow blob */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="w-[500px] h-[300px] rounded-full bg-[#22E07D] blur-[100px]"
              style={{ opacity: 0.035 }}
            />
          </div>

          {/* Decorative quote mark */}
          <div
            className="absolute top-6 left-8 font-display text-[8rem] leading-none text-[#22E07D] pointer-events-none select-none"
            style={{ opacity: 0.05 }}
            aria-hidden="true"
          >
            "
          </div>

          {/* Photo + quote layout */}
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-14">

            {/* Founder photo placeholder */}
            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              {/* TODO: Reemplazar con imagen real en /public/founder-placeholder.jpg */}
              <div
                className="w-[200px] h-[200px] rounded-full overflow-hidden border-2 border-[#22E07D]"
                style={{ boxShadow: "0 0 40px rgba(34, 224, 125, 0.15), 0 0 80px rgba(34, 224, 125, 0.05)" }}
              >
                <div className="w-full h-full bg-[#18181C] flex flex-col items-center justify-center gap-2">
                  <span className="font-display text-[#22E07D] text-7xl leading-none" style={{ letterSpacing: "-0.04em" }}>Q</span>
                  <span className="text-[#71717A] text-[10px] tracking-[0.2em] uppercase">Foto pendiente</span>
                </div>
              </div>
            </div>

            {/* Quote text */}
            <blockquote className="text-left">
              <p className="eyebrow mb-6">El fundador</p>
              <p className="text-[clamp(1.4rem,3vw,2.2rem)] leading-snug text-[#F4F4F5] font-light italic mb-6 max-w-[560px]">
                "Si te vendo más paneles de los que necesitas, te estafo.{" "}
                <span className="text-[#22E07D] not-italic font-semibold glow-green-text">
                  Así de simple.
                </span>
                "
              </p>
              <footer className="text-[#A1A1AA] text-base tracking-wide">
                — Quekas, Ingeniero Fundador
              </footer>
            </blockquote>
          </div>
        </motion.div>

        {/* Credentials grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 mb-10">
            {credentials.map((cred, i) => (
              <motion.li
                key={cred}
                initial={{ opacity: 0, x: 16 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                className="flex items-center gap-3 card-dark p-4"
              >
                <CheckCircle size={16} className="text-[#22E07D] flex-shrink-0" />
                <span className="text-[#A1A1AA] text-sm">{cred}</span>
              </motion.li>
            ))}
          </ul>

          <div className="text-center">
            <button
              onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <ArrowDown size={16} />
              Conoce mi proceso
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
