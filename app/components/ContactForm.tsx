"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

type FormData = {
  nombre: string;
  tipoBusiness: string;
  whatsapp: string;
  facturaRange: string;
  mensaje: string;
};

const businessTypes = [
  "Paletería / Heladería",
  "Tienda de abarrotes",
  "Lavandería",
  "Restaurante / Cocina",
  "Taller mecánico",
  "Oficina / Consultorio",
  "Bodega / Almacén",
  "Otro",
];

const facturaRanges = [
  "$3,000 – $5,000 MXN",
  "$5,000 – $8,000 MXN",
  "$8,000 – $12,000 MXN",
  "$12,000 – $20,000 MXN",
  "Más de $20,000 MXN",
];

export default function ContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    const msg = encodeURIComponent(
      `Hola, me llamo ${data.nombre}. Tengo un ${data.tipoBusiness} y pago ${data.facturaRange} de CFE al mes. Quiero mi diagnóstico gratuito.`
    );
    window.open(`https://wa.me/524614021579?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section
      id="contacto"
      className="bg-[#0D0D0D] py-24 pb-32 px-6 border-t border-[rgba(255,255,255,0.05)]"
    >
      <div className="max-w-[700px] mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-[#22E07D] text-sm uppercase tracking-[0.2em] mb-4">
            Contacto
          </p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-tight text-white mb-3">
            AGENDA TU DIAGNÓSTICO
            <br />
            GRATUITO.
          </h2>
          <p className="text-[#a0a0a0]">
            Te respondemos en menos de 2 horas en horario laboral.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111111] border border-[rgba(0,255,136,0.3)] rounded-2xl p-10 text-center"
          >
            <CheckCircle size={56} className="text-[#22E07D] mx-auto mb-4" />
            <h3 className="text-white text-2xl font-semibold mb-2">
              ¡Mensaje enviado!
            </h3>
            <p className="text-[#a0a0a0]">
              Te abrimos WhatsApp. Brian Quezada te responderá en menos de 2 horas.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-[#111111] rounded-2xl p-8 border border-[rgba(0,255,136,0.08)] flex flex-col gap-5"
          >
            {/* Name */}
            <div>
              <label className="block text-[#a0a0a0] text-sm mb-2">
                Nombre completo *
              </label>
              <input
                type="text"
                placeholder="Tu nombre"
                className={`w-full bg-[#0A0A0B] border rounded-xl px-4 py-3 text-white placeholder-[#555] outline-none transition-colors focus:border-[rgba(0,255,136,0.5)] ${
                  errors.nombre
                    ? "border-[#ff3b3b]"
                    : "border-[rgba(255,255,255,0.08)]"
                }`}
                {...register("nombre", { required: true })}
              />
              {errors.nombre && (
                <p className="text-[#ff3b3b] text-xs mt-1">Campo requerido</p>
              )}
            </div>

            {/* Business type */}
            <div>
              <label className="block text-[#a0a0a0] text-sm mb-2">
                Tipo de negocio *
              </label>
              <select
                className={`w-full bg-[#0A0A0B] border rounded-xl px-4 py-3 text-white outline-none transition-colors focus:border-[rgba(0,255,136,0.5)] ${
                  errors.tipoBusiness
                    ? "border-[#ff3b3b]"
                    : "border-[rgba(255,255,255,0.08)]"
                }`}
                {...register("tipoBusiness", { required: true })}
                defaultValue=""
              >
                <option value="" disabled className="text-[#555]">
                  Selecciona el tipo
                </option>
                {businessTypes.map((t) => (
                  <option key={t} value={t} className="bg-[#111111]">
                    {t}
                  </option>
                ))}
              </select>
              {errors.tipoBusiness && (
                <p className="text-[#ff3b3b] text-xs mt-1">Campo requerido</p>
              )}
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block text-[#a0a0a0] text-sm mb-2">
                WhatsApp (10 dígitos) *
              </label>
              <input
                type="tel"
                placeholder="4611234567"
                className={`w-full bg-[#0A0A0B] border rounded-xl px-4 py-3 text-white placeholder-[#555] outline-none transition-colors focus:border-[rgba(0,255,136,0.5)] font-mono ${
                  errors.whatsapp
                    ? "border-[#ff3b3b]"
                    : "border-[rgba(255,255,255,0.08)]"
                }`}
                {...register("whatsapp", {
                  required: true,
                  pattern: /^[0-9]{10}$/,
                })}
              />
              {errors.whatsapp && (
                <p className="text-[#ff3b3b] text-xs mt-1">
                  Ingresa 10 dígitos sin espacios
                </p>
              )}
            </div>

            {/* Factura range */}
            <div>
              <label className="block text-[#a0a0a0] text-sm mb-2">
                Pago mensual a CFE aproximado *
              </label>
              <select
                className={`w-full bg-[#0A0A0B] border rounded-xl px-4 py-3 text-white outline-none transition-colors focus:border-[rgba(0,255,136,0.5)] ${
                  errors.facturaRange
                    ? "border-[#ff3b3b]"
                    : "border-[rgba(255,255,255,0.08)]"
                }`}
                {...register("facturaRange", { required: true })}
                defaultValue=""
              >
                <option value="" disabled className="text-[#555]">
                  Selecciona el rango
                </option>
                {facturaRanges.map((r) => (
                  <option key={r} value={r} className="bg-[#111111]">
                    {r}
                  </option>
                ))}
              </select>
              {errors.facturaRange && (
                <p className="text-[#ff3b3b] text-xs mt-1">Campo requerido</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-[#a0a0a0] text-sm mb-2">
                Mensaje (opcional)
              </label>
              <textarea
                rows={3}
                placeholder="¿Algo específico que quieras saber?"
                className="w-full bg-[#0A0A0B] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white placeholder-[#555] outline-none transition-colors focus:border-[rgba(0,255,136,0.5)] resize-none"
                {...register("mensaje")}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full justify-center text-base py-4 mt-2 disabled:opacity-50"
            >
              {isSubmitting ? "Enviando..." : "Quiero mi diagnóstico"}
              <Send size={18} />
            </button>

            <p className="text-[#555] text-sm text-center">
              Sin compromiso. Sin spam. Solo respuestas honestas.
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
}
