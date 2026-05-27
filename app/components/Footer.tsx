"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, FileText, ExternalLink } from "lucide-react";
import QMEnergyLogo from "./QMEnergyLogo";

const WA_NUMBER = "524611491940";
const WA_MESSAGE =
  "Hola, vi su página y quiero agendar un diagnóstico gratuito de energía solar";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "El problema", href: "#problema" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Calculadora", href: "#calculadora" },
  { label: "Equipo", href: "#equipo" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

function WaIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#25D366" className="w-4 h-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-8 h-8 rounded-full bg-[#18181C] border border-[#1F1F23] flex items-center justify-center flex-shrink-0">
      {children}
    </div>
  );
}

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;

  return (
    <footer className="bg-[#0A0A0B] border-t border-[#1F1F23] pt-16 pb-8 px-6">
      <div className="max-w-[1100px] mx-auto" ref={ref}>

        {/* Top grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14"
        >
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <QMEnergyLogo size={24} />
              <span className="font-display text-[#F4F4F5] text-xl tracking-widest">QM ENERGY</span>
            </div>
            <p className="text-[#A1A1AA] text-sm leading-relaxed max-w-[260px]">
              Ingeniería solar honesta para negocios en Celaya, Guanajuato. Solo
              lo que necesitas. Sin promesas falsas.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary self-start text-sm px-5 py-3"
            >
              <WaIcon />
              Habla con Quekas — 461 149 1940
            </a>
          </div>

          {/* Nav */}
          <div>
            <p className="eyebrow mb-5">Navegación</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#A1A1AA] hover:text-[#F4F4F5] text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-5">Contacto</p>
            <ul className="flex flex-col gap-4">

              {/* WhatsApp */}
              <li>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <IconBox>
                    <WaIcon />
                  </IconBox>
                  <div>
                    <p className="text-[#F4F4F5] text-sm group-hover:text-[#25D366] transition-colors">
                      Habla con Quekas
                    </p>
                    <p className="text-[#71717A] text-xs font-mono-numbers">461 149 1940</p>
                  </div>
                </a>
              </li>

              {/* Dirección */}
              <li className="flex items-start gap-3">
                <IconBox>
                  <MapPin size={14} className="text-[#22E07D]" />
                </IconBox>
                <div>
                  {/* TODO: Agregar dirección real */}
                  <p className="text-[#F4F4F5] text-sm">Celaya, Guanajuato</p>
                  <p className="text-[#71717A] text-xs">México</p>
                  {/* TODO: Reemplazar con coordenadas reales de Google Maps */}
                  {/* <a href="https://maps.google.com/?q=..." target="_blank" rel="noopener noreferrer" className="text-[#22E07D] text-xs flex items-center gap-1 mt-0.5 hover:underline"><ExternalLink size={10} /> Ver en mapa</a> */}
                </div>
              </li>

              {/* RFC */}
              <li className="flex items-center gap-3">
                <IconBox>
                  <FileText size={14} className="text-[#22E07D]" />
                </IconBox>
                <div>
                  {/* TODO: Agregar RFC */}
                  <p className="text-[#A1A1AA] text-sm">RFC: <span className="text-[#71717A]">— pendiente —</span></p>
                </div>
              </li>

              {/* Horario */}
              <li className="flex items-center gap-3">
                <IconBox>
                  <Phone size={14} className="text-[#22E07D]" />
                </IconBox>
                <div>
                  <p className="text-[#F4F4F5] text-sm">Lun–Sáb, 9am–6pm</p>
                  <p className="text-[#71717A] text-xs">Horario de atención</p>
                </div>
              </li>

            </ul>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-[#1F1F23] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#71717A] text-xs">
            © {new Date().getFullYear()} QM Energy. Todos los derechos reservados.
          </p>
          <p className="text-[#3F3F46] text-xs">
            Celaya, Guanajuato · Ingeniería solar para negocios
          </p>
        </div>

      </div>
    </footer>
  );
}
