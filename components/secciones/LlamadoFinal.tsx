import { ArrowRight, Volleyball } from "lucide-react";
import { URL_LOGIN, URL_REGISTRO } from "@/lib/sitio";

/** El último empujón: un bloque grande que crece al entrar en pantalla. */
export default function LlamadoFinal() {
  return (
    <section className="w-full px-4 pb-24 sm:px-6 lg:px-10">
      <div
        data-acercar
        className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-[2rem] bg-lima px-6 py-20 text-center text-ink-950 sm:px-12 sm:py-28"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Volleyball data-paralaje="0.4" className="absolute -left-10 -top-10 h-56 w-56 opacity-15 sm:h-72 sm:w-72" />
          <Volleyball data-paralaje="-0.3" className="absolute -bottom-16 -right-8 h-64 w-64 opacity-15 sm:h-96 sm:w-96" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.55),transparent_60%)]" />
        </div>

        <div className="relative">
          <p className="text-sm font-bold uppercase tracking-[0.2em]">Tu próxima clase empieza acá</p>
          <h2 className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Menos papeles. Más tiempo en el patio.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base font-medium text-ink-900/80 sm:text-lg">
            Creá tu cuenta en un minuto y planificá tu primera clase hoy. Gratis, sin tarjeta.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={URL_REGISTRO}
              data-magnetico
              className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-ink-950 px-8 py-4 text-base font-bold text-white shadow-2xl transition-colors hover:bg-brand-700 sm:w-auto"
            >
              Crear cuenta gratis
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <a
              href={URL_LOGIN}
              className="inline-flex w-full items-center justify-center rounded-2xl border-2 border-ink-950/20 px-8 py-4 text-base font-bold transition hover:border-ink-950 sm:w-auto"
            >
              Ya tengo cuenta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
