"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

const MIN_BILL = 3000;
const MAX_BILL = 50000;
const DEFAULT_BILL = 8000;

function calculate(bill: number) {
  const panels = Math.max(4, Math.ceil(bill / 650));
  const investLow = panels * 10500;
  const investHigh = panels * 13500;
  const monthlySavings = Math.round(bill * 0.7);
  const investMid = (investLow + investHigh) / 2;
  const paybackMonths = Math.round(investMid / monthlySavings);
  const savings20y = monthlySavings * 240;
  return { panels, investLow, investHigh, monthlySavings, paybackMonths, savings20y };
}

function fmtMXN(v: number) {
  return "$" + Math.round(v).toLocaleString("es-MX") + " MXN";
}

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const spring = useSpring(value, { stiffness: 60, damping: 15 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    return spring.on("change", (v) => setDisplay(Math.round(v)));
  }, [spring]);

  return (
    <span className={className}>
      {prefix}
      {display.toLocaleString("es-MX")}
      {suffix}
    </span>
  );
}

function CounterOnView({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 30, damping: 15 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (isInView) mv.set(value);
  }, [isInView, value, mv]);

  useEffect(() => {
    return spring.on("change", (v) => setDisplay(Math.round(v)));
  }, [spring]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString("es-MX")}
      {suffix}
    </span>
  );
}

export default function ROICalculator() {
  const [bill, setBill] = useState(DEFAULT_BILL);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const calc = calculate(bill);
  const pct = Math.round(((bill - MIN_BILL) / (MAX_BILL - MIN_BILL)) * 100);

  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="calculadora"
      className="bg-[#0A0A0B] py-24 px-6 border-t border-[rgba(255,255,255,0.05)]"
    >
      <div className="max-w-[1200px] mx-auto" ref={sectionRef}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#22E07D] text-sm uppercase tracking-[0.2em] mb-4">
            Calculadora de ahorro
          </p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-white mb-3">
            ¿CUÁNTO PUEDES
            <br />
            AHORRAR?
          </h2>
          <p className="text-[#a0a0a0] text-lg mb-12 max-w-[480px]">
            Mueve el slider. Ve los números reales.
          </p>

          {/* Slider */}
          <div className="bg-[#111111] rounded-2xl p-8 md:p-10 border border-[rgba(0,255,136,0.08)] mb-6">
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-3 gap-1">
                <label className="text-[#a0a0a0] text-sm uppercase tracking-widest">
                  Pago mensual a CFE
                </label>
                <span className="font-mono text-2xl font-bold text-white">
                  {fmtMXN(bill)}
                </span>
              </div>

              {/* Custom slider track */}
              <div className="relative">
                <div
                  className="absolute top-1/2 -translate-y-1/2 left-0 h-1.5 rounded-full bg-[#22E07D]"
                  style={{ width: `${pct}%` }}
                />
                <input
                  type="range"
                  min={MIN_BILL}
                  max={MAX_BILL}
                  step={100}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="relative z-10"
                />
              </div>

              <div className="flex justify-between mt-1">
                <span className="text-[#555] text-xs font-mono">$3,000</span>
                <span className="text-[#555] text-xs font-mono">$50,000</span>
              </div>
            </div>

            {/* Results grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {/* Panels */}
              <div className="bg-[#0A0A0B] rounded-xl p-5 border border-[rgba(255,255,255,0.06)]">
                <p className="text-[#a0a0a0] text-xs uppercase tracking-widest mb-2">
                  Paneles necesarios
                </p>
                <p className="text-white text-3xl font-bold">
                  <AnimatedNumber value={calc.panels} suffix=" paneles" />
                </p>
                <p className="text-[#555] text-xs mt-1">550W tier 1 c/u</p>
              </div>

              {/* Investment */}
              <div className="bg-[#0A0A0B] rounded-xl p-5 border border-[rgba(255,255,255,0.06)]">
                <p className="text-[#a0a0a0] text-xs uppercase tracking-widest mb-2">
                  Inversión estimada
                </p>
                <p className="text-white text-xl font-bold leading-tight">
                  $
                  <AnimatedNumber value={calc.investLow / 1000} suffix="k" />
                  {" - "}$
                  <AnimatedNumber value={calc.investHigh / 1000} suffix="k MXN" />
                </p>
                <p className="text-[#555] text-xs mt-1">instalado y certificado</p>
              </div>

              {/* Monthly savings */}
              <div className="bg-[#0A0A0B] rounded-xl p-5 border border-[rgba(0,255,136,0.15)]">
                <p className="text-[#a0a0a0] text-xs uppercase tracking-widest mb-2">
                  Ahorro mensual
                </p>
                <p className="text-[#22E07D] text-3xl font-bold glow-green-text">
                  $<AnimatedNumber value={calc.monthlySavings} suffix=" MXN" />
                </p>
                <p className="text-[#22E07D] text-xs mt-1 opacity-70">
                  70% de tu factura actual
                </p>
              </div>

              {/* Payback */}
              <div className="bg-[#0A0A0B] rounded-xl p-5 border border-[rgba(255,255,255,0.06)]">
                <p className="text-[#a0a0a0] text-xs uppercase tracking-widest mb-2">
                  Recuperación
                </p>
                <p className="text-white text-xl font-bold">
                  ~<AnimatedNumber value={calc.paybackMonths} suffix=" meses" />
                </p>
                <p className="text-[#555] text-xs mt-1">
                  (~
                  <AnimatedNumber
                    value={Math.round(calc.paybackMonths / 12)}
                    suffix=" años"
                  />
                  )
                </p>
              </div>
            </div>

            {/* 20-year savings */}
            <div className="border-t border-[rgba(255,255,255,0.08)] pt-8 text-center">
              <p className="text-[#a0a0a0] text-sm uppercase tracking-widest mb-3">
                Ahorro total en 20 años
              </p>
              <CounterOnView
                value={calc.savings20y}
                prefix="$"
                suffix=" MXN"
                className="font-display text-[clamp(2.5rem,6vw,4rem)] text-[#FFD700] glow-gold-text"
              />
              <p className="text-[#555] text-sm mt-2">
                Lo que pagarías a CFE vs. lo que te queda en el bolsillo.
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-[#555] text-sm text-center mb-8">
            Cifras estimadas en condiciones óptimas de irradiación solar en
            Celaya. Diagnóstico en sitio determina números reales.
          </p>

          {/* CTA */}
          <div className="text-center">
            <button onClick={scrollToContact} className="btn-primary text-lg px-8 py-4">
              Quiero mi diagnóstico real
              <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
