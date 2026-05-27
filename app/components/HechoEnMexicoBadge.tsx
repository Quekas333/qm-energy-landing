import Image from "next/image";

export default function HechoEnMexicoBadge({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/hecho-en-mexico.png"
      alt="Hecho en México — Celaya, Guanajuato"
      width={200}
      height={200}
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
}
