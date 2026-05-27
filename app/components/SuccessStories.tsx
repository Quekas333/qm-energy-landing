"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Wrench, Layers, Settings } from "lucide-react";

const stories = [
  {
    icon: Wrench,
    business: "Taller metalmecánico",
    location: "Celaya, Gto.",
    before: 68000,
    after: 14000,
    savings: 79,
    kw: 48,
    payback: 38,
  },
  {
    icon: Layers,
    business: "Planta de inyección de plástico",
    location: "Apaseo el Grande, Gto.",
    before: 142000,
    after: 28000,
    savings: 80,
    kw: 96,
    payback: 42,
  },
  {
    icon: Settings,
    business: "Proveedor de autopartes (stamping)",
    location: "Celaya, Gto.",
    before: 215000,
    after: 38000,
    savings: 82,
    kw: 150,
    payback: 46,
  },
];

export default function SuccessStories() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="casos" className="bg-[#0A0A0B] py-24 px-6 border-t border-[#1F1F23]">
      <div className="max-w-[1200px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="eyebrow mb-4">Casos reales</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-[#F4F4F5]">
            PLANTAS QUE YA
            <br />
            RECUPERAN SU INVERSIÓN.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {stories.map((story, i) => {
            const Icon = story.icon;
            return (
              <motion.div
                key={story.business}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.18, duration: 0.8, type: "spring", stiffness: 75, damping: 18 }}
                className="card-dark p-6 flex flex-col gap-5"
              >
                {/* Header */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(34,224,125,0.08)] flex items-center justify-center flex-shrink-0">
                    <Icon size={22} className="text-[#22E07D]" />
                  </div>
                  <div>
                    <h3 className="text-[#F4F4F5] font-semibold">{story.business}</h3>
                    <p className="text-[#71717A] text-sm">{story.location}</p>
                  </div>
                </div>

                {/* Bill comparison */}
                <div className="bg-[#0A0A0B] rounded-xl p-4 flex items-center gap-4">
                  <div className="text-center flex-1">
                    <p className="text-[#71717A] text-xs uppercase tracking-widest mb-1">Antes</p>
                    <p className="text-[#EF4444] font-mono font-bold text-lg">
                      ${story.before.toLocaleString("es-MX")}
                    </p>
                  </div>
                  <div className="text-[#71717A] text-xl">→</div>
                  <div className="text-center flex-1">
                    <p className="text-[#71717A] text-xs uppercase tracking-widest mb-1">Después</p>
                    <p className="text-[#22E07D] font-mono font-bold text-lg">
                      ${story.after.toLocaleString("es-MX")}
                    </p>
                  </div>
                </div>

                {/* Savings badge */}
                <div className="flex items-center justify-center">
                  <div className="px-4 py-1.5 rounded-full bg-[rgba(34,224,125,0.1)] border border-[rgba(34,224,125,0.2)]">
                    <span className="text-[#22E07D] font-bold">{story.savings}% de ahorro</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#1F1F23]">
                  <div>
                    <p className="text-[#71717A] text-xs uppercase tracking-widest mb-0.5">Sistema</p>
                    <p className="text-[#F4F4F5] text-sm font-semibold">
                      {story.kw} kW instalados
                    </p>
                  </div>
                  <div>
                    <p className="text-[#71717A] text-xs uppercase tracking-widest mb-0.5">Retorno</p>
                    <p className="text-[#F4F4F5] text-sm font-semibold">
                      {story.payback} meses
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-[#71717A] text-sm text-center"
        >
          Casos representativos basados en instalaciones reales en el Bajío
        </motion.p>
      </div>
    </section>
  );
}
