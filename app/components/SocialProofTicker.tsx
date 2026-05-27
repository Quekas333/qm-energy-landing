"use client";

const messages = [
  "✓ Paletería en Centro ahorró $5,400/mes",
  "✓ Lavandería en Col. Jardines redujo factura 77%",
  "✓ Tienda de abarrotes recuperó inversión en 32 meses",
  "✓ Diagnóstico gratuito en menos de 24 horas",
  "✓ Taller mecánico en Zona Industrial bajó su factura $8,200/mes",
  "✓ Sistema instalado en 1 día, ahorro desde el primer mes",
];

export default function SocialProofTicker() {
  return (
    <div className="fixed top-16 left-0 right-0 z-30 bg-[#111114] border-b border-[#1F1F23] overflow-hidden h-9 flex items-center">
      <div className="ticker-wrapper">
        {[0, 1].map((copy) => (
          <span key={copy} className="ticker-content" aria-hidden={copy === 1 ? true : undefined}>
            {messages.map((msg, i) => {
              /* Extraer el número del mensaje para aplicar font-mono */
              const parts = msg.match(/^(.+?)(\$[\d,]+(?:\/mes)?|[\d]+%)(.*)$/);
              return (
                <span key={i} className="inline-flex items-center">
                  {parts ? (
                    <>
                      <span className="text-[#A1A1AA] text-xs tracking-wide px-3">{parts[1]}</span>
                      <span className="text-[#22E07D] text-xs font-mono-numbers font-medium">{parts[2]}</span>
                      {parts[3] && <span className="text-[#A1A1AA] text-xs tracking-wide">{parts[3]}</span>}
                    </>
                  ) : (
                    <span className="text-[#A1A1AA] text-xs tracking-wide px-3">{msg}</span>
                  )}
                  <span className="text-[#22E07D] text-[7px] opacity-50 mx-2">●</span>
                </span>
              );
            })}
          </span>
        ))}
      </div>
    </div>
  );
}
