import { ArrowRight, BookOpen, CalendarDays, Check, GraduationCap, School, Users } from "lucide-react";

const PASOS = [
  {
    numero: "01",
    icono: School,
    titulo: "Creá tu curso",
    texto: "Nivel, ciclo, turno e institución. Cargá a tus alumnos una vez y sumá un diagnóstico grupal para saber desde dónde arrancás.",
    acento: "from-lima/25",
    contenido: <PanelCurso />,
  },
  {
    numero: "02",
    icono: CalendarDays,
    titulo: "Planificá el año",
    texto: "Objetivos anuales y unidades didácticas con fecha de inicio y fin. Las clases quedan ordenadas dentro de cada unidad.",
    acento: "from-brand-500/30",
    contenido: <PanelUnidades />,
  },
  {
    numero: "03",
    icono: BookOpen,
    titulo: "Dá la clase",
    texto: "Abrí la clase del día, seguí la secuencia de juegos y tomá lista en segundos. Al terminar, queda marcada como dictada.",
    acento: "from-coral/25",
    contenido: <PanelClase />,
  },
  {
    numero: "04",
    icono: GraduationCap,
    titulo: "Evaluá y entregá",
    texto: "Rúbricas por clase, informe general del período con nota sugerida y todo en PDF para presentar.",
    acento: "from-cielo/25",
    contenido: <PanelEvaluacion />,
  },
];

/**
 * El recorrido de uso, del curso a la evaluación. En pantallas anchas la
 * sección queda fija y los pasos pasan de costado con el scroll (ver
 * `data-horizontal` en `Animaciones`); en el celular se apilan.
 */
export default function Recorrido() {
  return (
    <section id="recorrido" data-horizontal className="relative w-full overflow-hidden py-24 sm:py-32 lg:flex lg:h-screen lg:items-center lg:py-0">
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />

      <div data-pista className="flex flex-col gap-6 px-4 sm:px-6 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:px-10">
        <div className="flex flex-col justify-center lg:w-[34vw] lg:min-w-[420px] lg:pr-8">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-lima">
            <span className="h-px w-8 bg-lima" />
            Cómo funciona
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,5vw,4.2rem)] font-extrabold leading-[1] tracking-[-0.03em] text-white">
            Del año a la clase, <span className="texto-degrade">en cuatro pasos.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-300 sm:text-lg">
            Así se ve una semana con Planificador EF. Seguí bajando para recorrerla.
          </p>
          <p className="mt-8 hidden items-center gap-2 text-sm font-semibold text-ink-400 lg:flex">
            Scrolleá
            <ArrowRight className="h-4 w-4 animate-pulse text-lima" />
          </p>
        </div>

        {PASOS.map((paso) => (
          <article
            key={paso.numero}
            data-panel
            className={`tarjeta relative flex flex-col overflow-hidden bg-gradient-to-br ${paso.acento} to-transparent p-6 sm:p-8 lg:h-[72vh] lg:max-h-[640px] lg:w-[min(46vw,640px)]`}
          >
            <div className="flex items-start justify-between gap-4" data-panel-contenido>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                <paso.icono className="h-6 w-6" />
              </span>
              <span className="font-display text-6xl font-extrabold leading-none text-white/10 sm:text-7xl">{paso.numero}</span>
            </div>
            <h3 data-panel-contenido className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">
              {paso.titulo}
            </h3>
            <p data-panel-contenido className="mt-3 max-w-md text-ink-300">
              {paso.texto}
            </p>
            <div data-panel-contenido className="mt-8 flex-1 lg:flex lg:items-end">
              <div className="w-full">{paso.contenido}</div>
            </div>
          </article>
        ))}
      </div>

      {/* Progreso del recorrido (sólo cuando es horizontal). */}
      <div aria-hidden className="absolute inset-x-10 bottom-8 hidden h-1 overflow-hidden rounded-full bg-white/10 lg:block">
        <div data-progreso className="h-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-brand-500 to-lima" />
      </div>
    </section>
  );
}

function Fila({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-950/60 p-3">{children}</div>;
}

function PanelCurso() {
  return (
    <div className="space-y-2.5">
      <Fila>
        <Users className="h-5 w-5 text-lima" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">2do 4ta · Primaria</p>
          <p className="text-xs text-ink-400">Segundo ciclo · Turno mañana</p>
        </div>
        <span className="text-sm font-bold text-white">26 alumnos</span>
      </Fila>
      <div className="rounded-2xl border border-dashed border-white/15 p-3 text-xs leading-relaxed text-ink-300">
        <span className="font-semibold text-white">Diagnóstico grupal:</span> grupo activo, les cuesta esperar el
        turno. Trabajar juegos cooperativos al inicio.
      </div>
    </div>
  );
}

function PanelUnidades() {
  const unidades = [
    { t: "Habilidades motrices básicas", f: "Mar – Abr", w: "w-[38%]", c: "bg-lima" },
    { t: "Juegos cooperativos", f: "May – Jul", w: "w-[55%]", c: "bg-brand-400" },
    { t: "Iniciación al vóley", f: "Ago – Oct", w: "w-[48%]", c: "bg-coral" },
    { t: "Vida en la naturaleza", f: "Nov – Dic", w: "w-[30%]", c: "bg-cielo" },
  ];
  return (
    <div className="space-y-2.5">
      {unidades.map((u, i) => (
        <div key={u.t} className="rounded-2xl border border-white/10 bg-ink-950/60 p-3">
          <div className="flex justify-between gap-3 text-xs">
            <span className="font-semibold text-white">
              Unidad {i + 1} · {u.t}
            </span>
            <span className="shrink-0 text-ink-400">{u.f}</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-white/10">
            <div className={`h-full rounded-full ${u.c} ${u.w}`} style={{ marginLeft: `${i * 18}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function PanelClase() {
  const alumnos = ["Martina G.", "Tomás L.", "Sofía R.", "Joaquín P."];
  return (
    <div className="space-y-2.5">
      {alumnos.map((a, i) => (
        <Fila key={a}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
            {a.split(" ").map((p) => p[0]).join("")}
          </span>
          <span className="flex-1 text-sm font-medium text-white">{a}</span>
          <span
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
              i === 2 ? "bg-coral/20 text-coral" : "bg-lima text-ink-950"
            }`}
          >
            {i === 2 ? "Ausente" : (
              <>
                <Check className="h-3.5 w-3.5" /> Presente
              </>
            )}
          </span>
        </Fila>
      ))}
    </div>
  );
}

function PanelEvaluacion() {
  const filas = [
    { a: "Martina G.", n: "9" },
    { a: "Tomás L.", n: "8" },
    { a: "Sofía R.", n: "7,5" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-950/60">
      <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-white/10 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
        <span>Alumno</span>
        <span>Asistencia</span>
        <span>Nota</span>
      </div>
      {filas.map((f, i) => (
        <div key={f.a} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-white/5 px-4 py-3 text-sm last:border-0">
          <span className="font-medium text-white">{f.a}</span>
          <span className="text-ink-300">{[96, 92, 84][i]}%</span>
          <span className="w-10 rounded-lg bg-brand-500/20 py-1 text-center font-display font-bold text-brand-200">{f.n}</span>
        </div>
      ))}
    </div>
  );
}
