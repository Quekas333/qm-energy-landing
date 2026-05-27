"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sun, Zap, Shield, Wrench } from "lucide-react";

const guarantees = [
  { value: "25", unit: "años", label: "Garantía en paneles", icon: Sun },
  { value: "10", unit: "años", label: "Garantía en inversores", icon: Zap },
  { value: "1",  unit: "año",  label: "Garantía de instalación", icon: Shield },
];

const equipment = [
  {
    category: "Paneles",
    items: [
      "Monocristalinos de alta eficiencia (550W+)",
      "Certificados para condiciones locales",
      "25 años de garantía con el fabricante",
      "Rendimiento comprobado en clima de Bajío",
    ],
  },
  {
    category: "Inversores",
    items: [
      "Certificados con app de monitoreo incluida",
      "Visualización en tiempo real de generación",
      "Compatibles con red CFE",
      "Hasta 10 años de garantía",
    ],
  },
];

/* Brand pill — TODO: Reemplazar con logo SVG oficial cuando esté disponible */
const panelBrands = [
  { name: "LONGi",      color: "#E8000D" },
  { name: "JA Solar",   color: "#003087" },
  { name: "Trina Solar",color: "#FF6B00" },
];
const inverterBrands = [
  { name: "Huawei",   color: "#CF0A2C" },
  { name: "Growatt",  color: "#00A850" },
  { name: "SunGrow",  color: "#1B5FA8" },
];

function BrandPills({ brands }: { brands: { name: string; color: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[#1F1F23]">
      {brands.map((b) => (
        <span
          key={b.name}
          className="text-xs font-mono-numbers px-2.5 py-1 rounded-md border border-[#1F1F23] text-[#71717A] hover:border-[rgba(34,224,125,0.3)] hover:text-[#A1A1AA] transition-all duration-300 cursor-default"
        >
          {b.name}
        </span>
      ))}
    </div>
  );
}

export default function Equipment() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="bg-[#0A0A0B] py-24 px-6 border-t border-[#1F1F23]">
      <div className="max-w-[1200px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="eyebrow mb-4">Calidad</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] text-[#F4F4F5]">
            SOLO EQUIPO DE
            <br />
            CALIDAD MUNDIAL.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {equipment.map((eq, i) => (
            <motion.div
              key={eq.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.15, duration: 0.6 }}
              className="card-dark p-8"
            >
              <h3 className="eyebrow mb-5">{eq.category}</h3>
              <ul className="space-y-3">
                {eq.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#A1A1AA] text-sm">
                    <span className="text-[#22E07D] mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <BrandPills brands={i === 0 ? panelBrands : inverterBrands} />
            </motion.div>
          ))}
        </div>

        {/* Guarantee badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          <p className="eyebrow text-center mb-8" style={{ color: "#71717A" }}>
            Garantías incluidas
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {guarantees.map((g, i) => {
              const Icon = g.icon;
              return (
                <motion.div
                  key={g.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
                  className="card-dark flex flex-col items-center gap-3 p-6 text-center"
                >
                  <Icon size={28} className="text-[#22E07D]" />
                  <div>
                    <p
                      className="font-display text-5xl text-[#F4F4F5] font-mono-numbers"
                      style={{ textShadow: "0 0 40px rgba(34, 224, 125, 0.15)" }}
                    >
                      {g.value}
                    </p>
                    <p className="text-[#22E07D] text-sm">{g.unit}</p>
                  </div>
                  <p className="text-[#A1A1AA] text-sm">{g.label}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="text-center text-[#71717A] text-sm mt-10 flex items-center justify-center gap-2"
        >
          <Wrench size={14} />
          Mantenimiento opcional disponible a partir de los 6 meses de instalación
        </motion.p>
      </div>
    </section>
  );
}
