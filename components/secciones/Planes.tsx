import { ArrowRight, Check, Sparkles } from "lucide-react";
import Encabezado from "@/components/Encabezado";
import { PLANES, URL_REGISTRO, pesos } from "@/lib/sitio";

/** Los tres planes, con los mismos límites y precios que la app. */
export default function Planes() {
  return (
    <section id="planes" className="relative w-full py-24 sm:py-32">
      <div aria-hidden className="absolute left-1/2 top-1/3 -z-10 h-[30rem] w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-brand-600/20 blur-[140px]" />

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Encabezado
          centrado
          antetitulo="Planes"
          titulo={
            <>
              Empezá gratis. <span className="texto-degrade">Crecé cuando lo necesites.</span>
            </>
          }
          bajada="Sin contratos: los planes pagos se cobran por mes con Mercado Pago y los cancelás cuando quieras."
        />

        <div data-revelar-grupo className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 lg:grid-cols-3 lg:items-stretch">
          {PLANES.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-[1.75rem] p-7 sm:p-8 ${
                plan.destacado
                  ? "bg-gradient-to-b from-brand-600 to-brand-800 shadow-[0_30px_90px_-30px_rgba(99,102,241,0.9)] ring-1 ring-brand-300/40 lg:-my-4 lg:py-12"
                  : "tarjeta"
              }`}
            >
              {plan.destacado && (
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-lima px-3.5 py-1.5 text-xs font-bold text-ink-950">
                  <Sparkles className="h-3.5 w-3.5" />
                  14 días gratis
                </span>
              )}

              <h3 className="font-display text-2xl font-bold text-white">{plan.nombre}</h3>
              <p className={`mt-1.5 min-h-[3rem] text-sm ${plan.destacado ? "text-brand-100" : "text-ink-400"}`}>
                {plan.bajada}
              </p>

              <p className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-5xl font-extrabold tracking-tight text-white">
                  {plan.precio ? pesos(plan.precio) : "$0"}
                </span>
                <span className={plan.destacado ? "text-brand-100" : "text-ink-400"}>
                  {plan.precio ? "/ mes" : "para siempre"}
                </span>
              </p>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.beneficios.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-white">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        plan.destacado ? "bg-lima text-ink-950" : "bg-white/10 text-lima"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <a
                href={URL_REGISTRO}
                data-magnetico={plan.destacado ? "" : undefined}
                className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition-colors ${
                  plan.destacado
                    ? "bg-lima text-ink-950 hover:bg-white"
                    : "border border-white/15 text-white hover:border-white/30 hover:bg-white/5"
                }`}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
            </article>
          ))}
        </div>

        <p data-revelar className="mx-auto mt-10 max-w-2xl text-center text-sm text-ink-400">
          Todas las cuentas arrancan en el plan Gratis. La prueba de 14 días del plan Docente la
          activás cuando quieras, no pide tarjeta y al terminar volvés a tu plan sin perder nada.
        </p>
      </div>
    </section>
  );
}
