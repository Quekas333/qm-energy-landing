"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SlidersHorizontal, HardHat, Smartphone, ShieldCheck } from "lucide-react";

const cards = [
  {
    icon: SlidersHorizontal,
    title: "Solo los paneles que necesitas",
    body: "La competencia vende sistemas más grandes para cobrar más. Nosotros calculamos exactamente lo necesario.",
  },
  {
    icon: HardHat,
    title: "Conocimiento de ingeniero, no de vendedor",
    body: "Brian Quezada instala personalmente. Conoce las normativas. No improvisamos.",
  },
  {
    icon: Smartphone,
    title: "Monitoreo transparente para siempre",
    body: "Te queda la app del inversor. Ves tu generación y ahorro en tiempo real. Sin sorpresas.",
  },
  {
    icon: ShieldCheck,
    title: "Honestidad sobre lo que CFE seguirá cobrando",
    body: "Te explicamos los cobros fijos antes de instalar. Cero promesas que no podamos cumplir.",
  },
];

export default function WhyDifferent() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="bg-[#0A0A0B] py-24 px-6 border-t border-[#1F1F23]">
      <div className="max-w-[1200px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="eyebrow mb-4">Por qué elegirnos</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] text-[#F4F4F5]">
            LO QUE NOS HACE
            <br />
            DIFERENTES.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.1 + i * 0.15,
                  duration: 0.7,
                  type: "spring",
                  stiffness: 80,
                  damping: 18,
                }}
                className="card-dark p-8 flex flex-col gap-4 group"
                style={{
                  background: "var(--card-bg, #111114)",
                  transition: "background 400ms cubic-bezier(0.16,1,0.3,1), border-color 400ms cubic-bezier(0.16,1,0.3,1), transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms cubic-bezier(0.16,1,0.3,1)",
                }}
                whileHover={{}}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "linear-gradient(135deg, #111114 0%, #0A0A0B 100%)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#111114";
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-[rgba(34,224,125,0.08)] flex items-center justify-center group-hover:bg-[rgba(34,224,125,0.12)] transition-colors duration-300">
                  <Icon size={22} className="text-[#22E07D]" />
                </div>
                <h3 className="text-[#F4F4F5] font-semibold text-lg leading-snug">
                  {card.title}
                </h3>
                <p className="text-[#A1A1AA] text-sm leading-relaxed flex-1">
                  {card.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
