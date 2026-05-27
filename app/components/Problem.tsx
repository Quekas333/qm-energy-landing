"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Factory, Zap } from "lucide-react";

const LABEL = "El problema de tu planta";
const HEADLINE_1 = "TU COSTO DE ENERGÍA";
const HEADLINE_2 = "ES TU MAYOR DESVENTAJA.";
const SUB =
  "Los proveedores del sector automotriz en el Bajío enfrentan tarifas industriales CFE que suben ~10% anual mientras los OEM exigen más eficiencia y menos huella de carbono.";

const CARDS = [
  {
    Icon: TrendingUp,
    title: "Tarifas HM/HT sin techo",
    desc: "Tu planta opera con tarifa industrial de alto consumo. CFE la sube cada año sin previo aviso. La única forma de salir de esa trampa es generar tu propia energía.",
    stat: "Incremento promedio CFE industria 2022–2025: +28%",
  },
  {
    Icon: Factory,
    title: "OEMs exigen cadena verde",
    desc: "BMW, Mazda, Toyota y Honda tienen compromisos de carbono neutralidad y los extienden a toda su cadena. Un sistema solar documentado es tu respuesta más directa.",
    stat: "Toyota: supply chain net zero antes de 2030",
  },
  {
    Icon: Zap,
    title: "Capital que no estás recuperando",
    desc: "Una nave de manufactura mediana paga $80K–$350K/mes a CFE. En 4 años eso cubre tu sistema solar. Cada mes que esperas es capital que regalas.",
    stat: "ROI proyectado manufactura Bajío: 3–5 años",
  },
];

export default function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="problema" className="bg-[#0A0A0B] py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B35]">
            {LABEL}
          </p>
          <h2 className="mb-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-[#F4F4F5]">
            {HEADLINE_1}
            <br />
            {HEADLINE_2}
          </h2>
          <p className="text-base leading-relaxed text-[#A1A1AA] lg:text-lg">
            {SUB}
          </p>
        </motion.div>

        {/* Problem cards */}
        <motion.div
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-4 sm:grid-cols-3"
        >
          {CARDS.map(({ Icon, title, desc, stat }) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="group relative flex flex-col rounded-lg border border-[rgba(244,245,247,0.08)] bg-[#100C1C] p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#FF6B35]"
            >
              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[rgba(255,107,53,0.12)]">
                <Icon className="h-5 w-5 text-[#FF6B35]" aria-hidden="true" />
              </div>

              <h3 className="mb-3 text-[18px] font-semibold leading-snug text-[#F4F4F5]">
                {title}
              </h3>
              <p className="mb-6 flex-1 text-[15px] leading-relaxed text-[#8B95A5]">
                {desc}
              </p>

              {/* Stat line */}
              <p className="border-t border-[rgba(244,245,247,0.06)] pt-4 text-[13px] leading-relaxed text-[#6B7585]">
                {stat}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
