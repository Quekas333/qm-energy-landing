"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "¿Realmente voy a ahorrar tanto?",
    a: "Sí, en condiciones óptimas hasta 80% de tu factura. Pero te explicamos los cobros fijos de CFE antes de instalar para que no haya sorpresas. La honestidad es parte del servicio.",
  },
  {
    q: "¿Qué pasa si nubla muchos días?",
    a: "Los sistemas se diseñan considerando promedios anuales de irradiación solar en Celaya. Tenemos datos históricos de la zona. Los días nublados reducen la generación, pero el promedio anual garantiza el retorno calculado.",
  },
  {
    q: "¿Cuánto tiempo dura la instalación?",
    a: "Sistemas pequeños hasta 10 paneles: 1 día de trabajo. Sistemas más grandes: hasta 2 días. El material llega en máximo 15 días hábiles después del anticipo.",
  },
  {
    q: "¿Qué pasa si se daña un panel?",
    a: "25 años de garantía con el fabricante. Nosotros gestionamos el proceso de cambio sin costo adicional. Es parte de nuestro compromiso post-instalación.",
  },
  {
    q: "¿Tienen financiamiento?",
    a: "Actualmente trabajamos a contado para mantener precios competitivos. Si requieres financiamiento, lo conversamos en el diagnóstico y podemos orientarte sobre opciones disponibles.",
  },
  {
    q: "¿Por qué debo elegirlos a ustedes y no a otra empresa?",
    a: "Porque no inflamos sistemas. Porque el ingeniero te atiende personalmente. Porque te queda la app de monitoreo de por vida. Porque hasta hoy, cero clientes insatisfechos. Y porque si no te conviene, te lo decimos.",
  },
];

function FAQItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="border-b border-[rgba(255,255,255,0.07)] last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group"
      >
        <span
          className={`text-lg font-medium transition-colors ${
            open ? "text-[#22E07D]" : "text-white group-hover:text-[#22E07D]"
          }`}
        >
          {item.q}
        </span>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
            open
              ? "border-[#22E07D] bg-[rgba(0,255,136,0.1)]"
              : "border-[rgba(255,255,255,0.15)]"
          }`}
        >
          {open ? (
            <Minus size={14} className="text-[#22E07D]" />
          ) : (
            <Plus size={14} className="text-[#a0a0a0]" />
          )}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="text-[#a0a0a0] leading-relaxed pb-6 max-w-[700px]">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="faq" className="bg-[#0A0A0B] py-24 px-6 border-t border-[rgba(255,255,255,0.05)]">
      <div className="max-w-[900px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-[#22E07D] text-sm uppercase tracking-[0.2em] mb-4">
            Preguntas frecuentes
          </p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-white">
            LO QUE MÁS
            <br />
            NOS PREGUNTAN.
          </h2>
        </motion.div>

        {isInView && (
          <div>
            {faqs.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
