"use client";

import dynamic from "next/dynamic";

/**
 * Three.js es la dependencia más pesada de la landing: se baja aparte y sólo
 * en el navegador, así el texto y los botones del hero no lo esperan.
 */
const EscenaHero = dynamic(() => import("./EscenaHero"), { ssr: false });

export default function EscenaHeroDiferida() {
  return <EscenaHero />;
}
