/**
 * @deprecated Renombrado a QMEnergyLogo.tsx — brand rename a QM Energy.
 * Mantenido para no romper imports internos si los hubiera. Usar QMEnergyLogo en su lugar.
 */
export default function QuekasSolarLogo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {[0,45,90,135,180,225,270,315].map((deg) => {
        const r = (deg * Math.PI) / 180;
        return (
          <line key={deg}
            x1={16 + Math.cos(r) * 10} y1={16 + Math.sin(r) * 10}
            x2={16 + Math.cos(r) * 15} y2={16 + Math.sin(r) * 15}
            stroke="#a855f7" strokeWidth="2.2" strokeLinecap="round"
          />
        );
      })}
      <circle cx="16" cy="16" r="7" fill="#a855f7" />
      <circle cx="16" cy="16" r="4.5" fill="#c084fc" />
    </svg>
  );
}
