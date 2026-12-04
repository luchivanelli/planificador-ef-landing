import { Volleyball } from "lucide-react";

/** La misma marca que la app: pelota en un cuadrado índigo y "Planificador EF". */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-[0_10px_24px_-10px_rgba(99,102,241,0.9)]">
        <Volleyball className="h-[18px] w-[18px]" />
      </span>
      <span className="font-display text-[17px] font-bold leading-none tracking-tight text-white">
        Planificador <span className="text-lima">EF</span>
      </span>
    </span>
  );
}
