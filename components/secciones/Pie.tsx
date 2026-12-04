import Logo from "@/components/Logo";
import { SECCIONES, URL_LOGIN, URL_REGISTRO } from "@/lib/sitio";

export default function Pie() {
  return (
    <footer className="w-full border-t border-white/10">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-4 py-14 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-10">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-400">
            Planificación, asistencia y evaluación para docentes y estudiantes de Educación Física.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">Producto</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SECCIONES.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-ink-300 transition hover:text-white">
                    {s.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">Cuenta</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={URL_REGISTRO} className="text-ink-300 transition hover:text-white">
                  Crear cuenta
                </a>
              </li>
              <li>
                <a href={URL_LOGIN} className="text-ink-300 transition hover:text-white">
                  Ingresar
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <p className="mx-auto w-full max-w-[1440px] px-4 py-6 text-xs text-ink-500 sm:px-6 lg:px-10">
          © 2026 Planificador EF. Hecho en Argentina.
        </p>
      </div>
    </footer>
  );
}
