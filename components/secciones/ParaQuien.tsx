import { ArrowRight, Backpack, Check, Megaphone } from "lucide-react";
import Encabezado from "@/components/Encabezado";
import { URL_REGISTRO } from "@/lib/sitio";

const PERFILES = [
  {
    icono: Backpack,
    etiqueta: "Estudiantes del profesorado",
    titulo: "Llegá a tus prácticas con todo planificado",
    texto:
      "Armá las unidades y las clases de tus residencias, presentá el plan de clase en PDF y evaluá con rúbricas como te lo piden en el profesorado.",
    puntos: ["Hasta 3 cursos de práctica", "Plan de clase y asistencia en PDF", "Rúbricas en cada clase"],
    color: "text-lima",
    borde: "hover:border-lima/40",
  },
  {
    icono: Megaphone,
    etiqueta: "Docentes",
    titulo: "Todos tus cursos y escuelas, sin papeles",
    texto:
      "Planificá el año de cada curso, reutilizá tus juegos de una escuela a otra y cerrá el trimestre con el informe general y la nota sugerida de cada alumno.",
    puntos: ["Cursos y juegos ilimitados", "Informe general del alumno y del curso", "Todas las descargas en PDF"],
    color: "text-brand-300",
    borde: "hover:border-brand-400/40",
  },
];

/** Los dos públicos de la app. De fondo, las líneas de una cancha se dibujan con el scroll. */
export default function ParaQuien() {
  return (
    <section className="relative w-full overflow-hidden py-24 sm:py-32">
      <svg
        aria-hidden
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.22]"
        fill="none"
        stroke="#c6f135"
        strokeWidth="2"
      >
        <path data-trazo d="M60 60 H1140 V540 H60 Z M600 60 V540 M600 300 m-90 0 a90 90 0 1 0 180 0 a90 90 0 1 0 -180 0 M60 180 H200 V420 H60 M1140 180 H1000 V420 H1140" />
      </svg>

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Encabezado
          centrado
          antetitulo="Para quién es"
          titulo={
            <>
              Para quien recién empieza <span className="texto-degrade">y para quien ya tiene mil cursos.</span>
            </>
          }
        />

        <div data-revelar-grupo className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {PERFILES.map((p) => (
            <article key={p.etiqueta} className={`tarjeta flex flex-col p-7 transition-colors sm:p-10 ${p.borde}`}>
              <div className="flex items-center gap-3">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ${p.color}`}>
                  <p.icono className="h-6 w-6" />
                </span>
                <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${p.color}`}>{p.etiqueta}</p>
              </div>
              <h3 className="mt-6 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{p.titulo}</h3>
              <p className="mt-4 text-ink-300">{p.texto}</p>
              <ul className="mt-6 space-y-2.5">
                {p.puntos.map((punto) => (
                  <li key={punto} className="flex items-center gap-2.5 text-sm text-ink-200">
                    <Check className={`h-4 w-4 ${p.color}`} />
                    {punto}
                  </li>
                ))}
              </ul>
              <a
                href={URL_REGISTRO}
                className="group mt-8 inline-flex items-center gap-2 self-start text-sm font-bold text-white"
              >
                Empezar gratis
                <ArrowRight className={`h-4 w-4 transition group-hover:translate-x-1 ${p.color}`} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
