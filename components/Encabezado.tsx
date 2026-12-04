/** Antetítulo, título grande y bajada de cada sección. */
export default function Encabezado({
  antetitulo,
  titulo,
  bajada,
  centrado = false,
}: {
  antetitulo: string;
  titulo: React.ReactNode;
  bajada?: string;
  centrado?: boolean;
}) {
  return (
    <div data-revelar className={`max-w-3xl ${centrado ? "mx-auto text-center" : ""}`}>
      <p className={`flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-lima ${centrado ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-lima" />
        {antetitulo}
      </p>
      <h2 className="mt-4 font-display text-[clamp(2.1rem,5vw,4rem)] font-extrabold leading-[1] tracking-[-0.03em] text-white">
        {titulo}
      </h2>
      {bajada && <p className="mt-5 text-base leading-relaxed text-ink-300 sm:text-lg">{bajada}</p>}
    </div>
  );
}
