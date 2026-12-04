import {
  CalendarRange,
  ClipboardCheck,
  FileDown,
  Gamepad2,
  GraduationCap,
  Layers,
  RefreshCw,
  Smartphone,
} from "lucide-react";
import Encabezado from "@/components/Encabezado";

/**
 * Lo que hace la app, en una grilla "bento": las dos funciones que más
 * convencen (la clase armada con juegos y la evaluación) ocupan más lugar.
 */
export default function Funciones() {
  return (
    <section id="funciones" className="relative w-full py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Encabezado
          antetitulo="Funciones"
          titulo={
            <>
              Todo lo que pasa en tu clase,{" "}
              <span className="texto-degrade">en un solo lugar.</span>
            </>
          }
          bajada="Dejá de saltar entre la carpeta, el Excel y el grupo de WhatsApp. Planificás, das la clase, tomás lista y evaluás desde la misma app."
        />

        <div data-revelar-grupo className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-[auto_auto_auto]">
          {/* Clase con juegos: la grande. */}
          <article className="tarjeta overflow-hidden p-6 sm:col-span-2 lg:col-span-4 lg:row-span-2 sm:p-8">
            <Icono icono={Gamepad2} color="text-lima bg-lima/10" />
            <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
              Armá cada clase con tu banco de juegos
            </h3>
            <p className="mt-3 max-w-lg text-ink-300">
              Ordená la secuencia en inicio, desarrollo y cierre, con los minutos de cada bloque.
              Buscá juegos por edad, categoría y estrategia de enseñanza, o creá uno nuevo sin salir
              de la clase.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { nombre: "Mancha congelada", edad: "6 a 8 años", cat: "Cooperativo", tono: "border-lima/40 text-lima" },
                { nombre: "Quemado con aros", edad: "9 a 12 años", cat: "Deportivo", tono: "border-brand-400/40 text-brand-300" },
                { nombre: "Espejos en parejas", edad: "6 a 8 años", cat: "Expresión corporal", tono: "border-coral/40 text-coral" },
              ].map((j) => (
                <div key={j.nombre} className="rounded-2xl border border-white/10 bg-ink-950/50 p-4">
                  <span className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold ${j.tono}`}>
                    {j.cat}
                  </span>
                  <p className="mt-3 font-semibold text-white">{j.nombre}</p>
                  <p className="text-xs text-ink-400">{j.edad}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink-300">
              {["Mando directo", "Asignación de tareas", "Enseñanza recíproca", "Descubrimiento guiado", "Resolución de problemas"].map((e) => (
                <span key={e} className="rounded-full bg-white/5 px-3 py-1.5">
                  {e}
                </span>
              ))}
            </div>
          </article>

          {/* Evaluación. */}
          <article className="tarjeta p-6 sm:p-7 lg:col-span-2 lg:row-span-2">
            <Icono icono={GraduationCap} color="text-brand-300 bg-brand-500/15" />
            <h3 className="mt-5 font-display text-2xl font-bold text-white">Evaluá con rúbricas y obtené una nota sugerida</h3>
            <p className="mt-3 text-ink-300">
              Puntuá a cada alumno por indicador en cada clase. El informe general combina rúbricas y
              asistencia del período y te sugiere la nota.
            </p>
            <div className="mt-6 space-y-3">
              {[
                { n: "Cooperación", v: 90 },
                { n: "Respeto de reglas", v: 75 },
                { n: "Coordinación", v: 60 },
              ].map((r) => (
                <div key={r.n}>
                  <div className="flex justify-between text-xs">
                    <span className="text-ink-300">{r.n}</span>
                    <span className="font-semibold text-white">{r.v}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-lima" style={{ width: `${r.v}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-end justify-between rounded-2xl border border-white/10 bg-ink-950/50 p-4">
              <div>
                <p className="text-xs text-ink-400">Nota sugerida</p>
                <p className="font-display text-4xl font-extrabold text-white">8,5</p>
              </div>
              <p className="text-right text-xs text-ink-400">
                Rúbricas 70%
                <br />
                Asistencia 30%
              </p>
            </div>
          </article>

          <Chica
            icono={CalendarRange}
            color="text-cielo bg-cielo/10"
            titulo="Del año a la clase"
            texto="Planificación anual con objetivos, unidades con fechas y clases que cuelgan de cada unidad."
            clase="lg:col-span-2"
          />
          <Chica
            icono={ClipboardCheck}
            color="text-lima bg-lima/10"
            titulo="Asistencia en un toque"
            texto="Pasá lista desde el celular y descargá la planilla completa con el total de faltas."
            clase="lg:col-span-2"
          />
          <Chica
            icono={FileDown}
            color="text-coral bg-coral/10"
            titulo="PDF listos para entregar"
            texto="Plan de clase, asistencia e informe de evaluación, con un formato prolijo para imprimir o mandar."
            clase="lg:col-span-2"
          />
          <Chica
            icono={Layers}
            color="text-brand-300 bg-brand-500/15"
            titulo="Ejes NAP y contenidos"
            texto="Cada clase con su objetivo, tema, contenidos y eje NAP según el nivel y el ciclo del curso."
            clase="lg:col-span-2"
          />
          <Chica
            icono={RefreshCw}
            color="text-cielo bg-cielo/10"
            titulo="Clases que se mueven"
            texto="¿Llovió o hubo acto? Marcá la clase como suspendida y reprogramala sin perder lo planificado."
            clase="lg:col-span-2"
          />
          <Chica
            icono={Smartphone}
            color="text-lima bg-lima/10"
            titulo="En el patio, desde el celular"
            texto="Funciona en el teléfono, la tablet o la compu. No hay nada que instalar."
            clase="lg:col-span-2"
          />
        </div>
      </div>
    </section>
  );
}

function Icono({ icono: Icono, color }: { icono: React.ElementType; color: string }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}>
      <Icono className="h-6 w-6" />
    </span>
  );
}

function Chica({
  icono,
  color,
  titulo,
  texto,
  clase = "",
}: {
  icono: React.ElementType;
  color: string;
  titulo: string;
  texto: string;
  clase?: string;
}) {
  return (
    <article className={`tarjeta p-6 sm:p-7 ${clase}`}>
      <Icono icono={icono} color={color} />
      <h3 className="mt-5 font-display text-xl font-bold text-white">{titulo}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-300">{texto}</p>
    </article>
  );
}
