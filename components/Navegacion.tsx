"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { SECCIONES, URL_LOGIN, URL_REGISTRO } from "@/lib/sitio";

/**
 * Barra fija. Transparente arriba de todo y con fondo al bajar; marca la
 * sección que se está viendo y en el celular abre un menú a pantalla completa.
 */
export default function Navegacion() {
  const [conFondo, setConFondo] = useState(false);
  const [pasoElHero, setPasoElHero] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [activa, setActiva] = useState<string | null>(null);

  useEffect(() => {
    const alScroll = () => {
      setConFondo(window.scrollY > 24);
      // Cerca del final ya está el llamado grande: el botón fijo se esconde.
      const alFinal = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 900;
      setPasoElHero(window.scrollY > window.innerHeight * 0.9 && !alFinal);
    };
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActiva(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECCIONES.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observador.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", alScroll);
      observador.disconnect();
    };
  }, []);

  // Con el menú abierto no se scrollea la página de atrás.
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    const alTeclear = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [abierto]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          conFondo || abierto
            ? "border-b border-white/10 bg-ink-950/75 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <a href="#inicio" aria-label="Planificador EF, ir al inicio" onClick={() => setAbierto(false)}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
            {SECCIONES.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`block rounded-full px-4 py-2 text-sm font-medium transition ${
                    activa === s.id ? "bg-white/10 text-white" : "text-ink-300 hover:text-white"
                  }`}
                >
                  {s.etiqueta}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={URL_LOGIN}
              className="rounded-full px-4 py-2 text-sm font-semibold text-ink-200 transition hover:text-white"
            >
              Ingresar
            </a>
            <a
              href={URL_REGISTRO}
              className="group inline-flex items-center gap-1.5 rounded-full bg-lima px-4 py-2 text-sm font-bold text-ink-950 transition hover:bg-white"
            >
              Crear cuenta gratis
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
          >
            {abierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Fuera del <header>: su `backdrop-blur` lo vuelve el contenedor de los
          elementos `fixed` de adentro y el panel quedaba sin altura. */}
      <div
        id="menu-movil"
        className={`fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col bg-ink-950 px-4 pb-8 pt-6 transition-all duration-300 md:hidden ${
          abierto ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {SECCIONES.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={() => setAbierto(false)}
                className="flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-bold text-white"
                style={{ transitionDelay: abierto ? `${i * 40}ms` : "0ms" }}
              >
                {s.etiqueta}
                <ArrowRight className="h-6 w-6 text-lima" />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-3">
          <a
            href={URL_REGISTRO}
            className="flex items-center justify-center gap-2 rounded-2xl bg-lima px-5 py-4 text-base font-bold text-ink-950"
          >
            Crear cuenta gratis
            <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href={URL_LOGIN}
            className="flex items-center justify-center rounded-2xl border border-white/15 px-5 py-4 text-base font-semibold text-white"
          >
            Ya tengo cuenta
          </a>
        </div>
      </div>

      {/* Celular: el registro siempre a mano después del hero. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/85 p-3 backdrop-blur-xl transition-all duration-300 md:hidden ${
          pasoElHero && !abierto ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
        }`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={URL_REGISTRO}
          className="flex items-center justify-center gap-2 rounded-2xl bg-lima px-5 py-3.5 text-base font-bold text-ink-950"
        >
          Crear cuenta gratis
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </>
  );
}
