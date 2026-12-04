import { ArrowRight, Check, CheckCircle2, ClipboardCheck, Clock, FileDown, PlayCircle, Sparkles, Star } from "lucide-react";
import EscenaHeroDiferida from "@/components/three/EscenaHeroDiferida";
import { URL_REGISTRO } from "@/lib/sitio";

const BLOQUES = [
  { tipo: "Inicio", minutos: 10, juego: "Mancha congelada", etiqueta: "Cooperativo", color: "bg-lima" },
  { tipo: "Desarrollo", minutos: 25, juego: "Pases en triángulo", etiqueta: "Deportivo", color: "bg-brand-400" },
  { tipo: "Cierre", minutos: 5, juego: "Vuelta a la calma", etiqueta: "Expresión corporal", color: "bg-coral" },
];

const ALUMNOS = ["MG", "TL", "SR", "JP", "AV"];

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      {/* Fondo: brillos de color, grilla de cancha y la escena 3D. */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <div className="absolute -left-40 top-[-10%] h-[38rem] w-[38rem] rounded-full bg-brand-600/30 blur-[140px]" />
        <div className="absolute -right-32 bottom-[-20%] h-[34rem] w-[34rem] rounded-full bg-lima/10 blur-[140px]" />
        <div className="grilla absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>
      <div className="absolute inset-0 -z-10 opacity-70 md:opacity-100">
        <EscenaHeroDiferida />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink-950" />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:px-10">
        <div className="min-w-0 max-w-2xl">
          <p
            data-hero="insignia"
            className="inline-flex items-center gap-2 rounded-full border border-lima/30 bg-lima/10 px-3 py-1.5 text-xs font-semibold text-lima sm:text-sm"
          >
            <span className="h-2 w-2 animate-pulso rounded-full bg-lima" />
            Hecho por y para profes de Educación Física
          </p>

          <h1
            data-hero="titulo"
            className="mt-6 font-display text-[clamp(2.4rem,4.5vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-white"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-linea className="block">Planificá tus clases</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-linea className="block">de Educación Física</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-linea className="texto-degrade block">en minutos.</span>
            </span>
          </h1>

          <p data-hero="bajada" className="mt-6 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg">
            Planificación anual, unidades, clases armadas con tu banco de juegos, asistencia y
            evaluación con rúbricas. Todo en una app pensada para el patio, no para la oficina.
          </p>

          <div data-hero="acciones" className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={URL_REGISTRO}
              data-magnetico
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-lima px-7 py-4 text-base font-bold text-ink-950 shadow-[0_20px_50px_-15px_rgba(198,241,53,0.6)] transition-colors hover:bg-white"
            >
              Crear cuenta gratis
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#recorrido"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-base font-semibold text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <PlayCircle className="h-5 w-5 text-lima" />
              Ver cómo funciona
            </a>
          </div>

          <ul data-hero="garantias" className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-300">
            {["Gratis para siempre", "Sin tarjeta", "14 días del plan Docente gratis"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-lima" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] [perspective:1400px]">
          <Maqueta />
        </div>
      </div>
    </section>
  );
}

/** Una clase del día como se ve en la app, armada con HTML para que cargue al instante. */
function Maqueta() {
  return (
    <div data-hero="maqueta" className="relative">
      <div data-flotar className="relative rounded-[1.75rem] border border-white/15 bg-ink-900/90 p-2 shadow-[0_40px_120px_-30px_rgba(79,70,229,0.75)] will-change-transform">
        <div className="rounded-[1.35rem] border border-white/10 bg-gradient-to-b from-ink-800 to-ink-900 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">Martes 10 · 2do 4ta</p>
              <p className="mt-1 truncate font-display text-lg font-bold text-white sm:text-xl">Unidad 3 · Juegos cooperativos</p>
            </div>
            <span className="shrink-0 rounded-full bg-brand-500/20 px-2.5 py-1 text-[11px] font-semibold text-brand-200">
              Planificada
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-ink-300">
            <span className="rounded-full border border-white/10 px-2.5 py-1">Eje NAP: juegos motores</span>
            <span className="flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1">
              <Clock className="h-3 w-3" /> 40 min
            </span>
          </div>

          <ol className="mt-4 space-y-2.5">
            {BLOQUES.map((b, i) => (
              <li key={b.tipo} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${b.color} font-display text-sm font-extrabold text-ink-950`}>
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                    {b.tipo} · {b.minutos} min
                  </p>
                  <p className="truncate text-sm font-semibold text-white">{b.juego}</p>
                </div>
                <span className="hidden shrink-0 rounded-full bg-white/5 px-2 py-1 text-[10px] font-medium text-ink-300 sm:inline">
                  {b.etiqueta}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white/[0.04] p-3">
            <div className="flex -space-x-2">
              {ALUMNOS.map((a, i) => (
                <span
                  key={a}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink-900 text-[10px] font-bold text-ink-950"
                  style={{ background: ["#c6f135", "#a5b4fc", "#ff7a59", "#38bdf8", "#f1f5f9"][i] }}
                >
                  {a}
                </span>
              ))}
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink-900 bg-ink-700 text-[10px] font-bold text-white">
                +21
              </span>
            </div>
            <span className="flex items-center gap-1.5 rounded-xl bg-lima px-3 py-2 text-xs font-bold text-ink-950">
              <ClipboardCheck className="h-4 w-4" />
              Tomar lista
            </span>
          </div>
        </div>
      </div>

      {/* Etiquetas flotantes con lo que pasa después de la clase. */}
      <div
        data-hero="chip"
        className="absolute -left-3 -top-7 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-850/95 px-3 py-2.5 shadow-2xl sm:-left-8"
      >
        <CheckCircle2 className="h-5 w-5 text-lima" />
        <div className="leading-tight">
          <p className="text-[10px] uppercase tracking-wider text-ink-400">Asistencia</p>
          <p className="text-sm font-bold text-white">24 de 26</p>
        </div>
      </div>
      <div
        data-hero="chip"
        className="absolute -right-2 top-1/2 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-850/95 px-3 py-2.5 shadow-2xl sm:-right-8"
      >
        <Star className="h-5 w-5 fill-brand-400 text-brand-400" />
        <div className="leading-tight">
          <p className="text-[10px] uppercase tracking-wider text-ink-400">Rúbrica</p>
          <p className="text-sm font-bold text-white">Cooperación · 4/4</p>
        </div>
      </div>
      <div
        data-hero="chip"
        className="absolute -bottom-5 left-6 flex items-center gap-2 rounded-2xl border border-coral/30 bg-coral px-3 py-2.5 text-ink-950 shadow-2xl sm:left-12"
      >
        <FileDown className="h-5 w-5" />
        <p className="text-sm font-bold">Plan de clase en PDF</p>
        <Sparkles className="h-4 w-4" />
      </div>
    </div>
  );
}
