"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

function CountUp({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  // Valor final renderizado desde el servidor: nunca se muestra un 0.
  return (
    <span className="font-mono-numbers">
      {prefix}{target}{suffix}
    </span>
  );
}

const stats = [
  {
    target: 1,
    prefix: "+",
    suffix: " año",
    label: "En operación",
    description:
      "Jóvenes, honestos y con hambre de hacer bien el trabajo. Sin vicios del pasado.",
  },
  {
    /* TODO: Cambiar a número real cuando user lo defina */
    target: 100,
    suffix: "%",
    label: "Proyectos entregados",
    description:
      "Cada instalación completada en tiempo y forma. Nuestra reputación depende de cada proyecto.",
  },
  {
    target: 25,
    suffix: " años",
    label: "De garantía en paneles",
    description:
      "Los paneles que instalamos tienen garantía de fábrica por 25 años de potencia.",
  },
];

export default function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="por-que-nosotros"
      className="relative bg-[#0A0A0B] py-24 px-6 border-t border-b border-[#1F1F23]"
    >
      <div className="max-w-[1000px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="eyebrow mb-4">Transparencia total</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] text-[#F4F4F5]">
            POR QUÉ CONFIAR
            <br />
            EN NOSOTROS
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.14 }}
              className="card-dark p-8 flex flex-col items-center gap-4 text-center"
            >
              <div
                className="font-display text-[clamp(3.5rem,8vw,5rem)] leading-none text-[#22E07D]"
                style={{
                  textShadow: "0 0 60px rgba(34, 224, 125, 0.35), 0 0 120px rgba(34, 224, 125, 0.1)",
                  fontWeight: 900,
                }}
              >
                <CountUp target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-[#F4F4F5] font-semibold text-base">{stat.label}</p>
                <p className="text-[#71717A] text-sm leading-relaxed">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
