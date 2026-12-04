import { Plus } from "lucide-react";
import Encabezado from "@/components/Encabezado";

const PREGUNTAS = [
  {
    p: "¿Es gratis de verdad?",
    r: "Sí. El plan Gratis no vence: incluye 1 curso, hasta 30 juegos propios en tu banco, la planificación completa, las clases y la asistencia. Pasás a un plan pago sólo si necesitás más cursos, evaluación o descargas en PDF.",
  },
  {
    p: "¿La prueba de 14 días pide tarjeta?",
    r: "No. La prueba del plan Docente la activás vos cuando quieras desde la app, una sola vez. Cuando termina volvés a tu plan y no se borra nada de lo que cargaste.",
  },
  {
    p: "¿Qué diferencia hay entre el plan Estudiante y el Docente?",
    r: "El Estudiante está pensado para las prácticas del profesorado: hasta 3 cursos, 100 juegos, rúbricas en cada clase y PDF del plan de clase y la asistencia. El Docente es todo ilimitado y suma el informe general de evaluación del alumno y del curso, con nota sugerida y su PDF.",
  },
  {
    p: "¿Cómo se paga? ¿Puedo cancelar?",
    r: "Los planes pagos son mensuales y se cobran con Mercado Pago. Cancelás cuando quieras desde \"Mi plan\" y seguís con tu plan hasta el final del mes que ya pagaste.",
  },
  {
    p: "¿Qué pasa con mis cursos si bajo de plan?",
    r: "No se borra nada. Elegís qué cursos querés seguir editando según tu plan, y los demás quedan disponibles en solo lectura.",
  },
  {
    p: "¿Funciona en el celular?",
    r: "Sí. Planificador EF funciona desde el navegador en el celular, la tablet o la compu, sin instalar nada. Ideal para tomar lista en el patio.",
  },
];

/** Preguntas frecuentes con `<details>`: funcionan sin JavaScript y son accesibles. */
export default function Preguntas() {
  return (
    <section id="preguntas" className="relative w-full py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Encabezado
            antetitulo="Preguntas"
            titulo={
              <>
                Lo que más <span className="texto-degrade">nos preguntan.</span>
              </>
            }
            bajada="¿Te quedó alguna duda? Creá tu cuenta gratis y probalo con tus propios cursos."
          />
        </div>

        <div data-revelar-grupo className="divide-y divide-white/10 border-y border-white/10">
          {PREGUNTAS.map((item, i) => (
            <details key={item.p} className="group py-1" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
                <span className="font-display text-lg font-bold text-white transition group-hover:text-lima sm:text-xl">
                  {item.p}
                </span>
                <span className="icono-faq flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-lima transition duration-300">
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-ink-300">{item.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
