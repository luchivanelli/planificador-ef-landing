import Animaciones from "@/components/Animaciones";
import Navegacion from "@/components/Navegacion";
import Cinta from "@/components/secciones/Cinta";
import Funciones from "@/components/secciones/Funciones";
import Hero from "@/components/secciones/Hero";
import LlamadoFinal from "@/components/secciones/LlamadoFinal";
import ParaQuien from "@/components/secciones/ParaQuien";
import Pie from "@/components/secciones/Pie";
import Planes from "@/components/secciones/Planes";
import Preguntas from "@/components/secciones/Preguntas";
import Recorrido from "@/components/secciones/Recorrido";

export default function Inicio() {
  return (
    <>
      <Navegacion />
      <main className="w-full">
        <Hero />
        <Cinta />
        <Funciones />
        <Recorrido />
        <ParaQuien />
        <Planes />
        <Preguntas />
        <LlamadoFinal />
      </main>
      <Pie />
      <Animaciones />
    </>
  );
}
