"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Fondo 3D del hero: pelotas, aros y conos de entrenamiento que flotan y
 * reaccionan al mouse y al scroll.
 *
 * Pensado para que no pese: se carga aparte (ver `EscenaHeroDiferida`), limita
 * la resolución en pantallas densas, usa menos objetos en el celular y deja de
 * dibujar cuando el hero no se ve o la pestaña está oculta. Con "reducir
 * movimiento" dibuja un solo cuadro quieto.
 */

type Flotante = {
  objeto: THREE.Object3D;
  base: THREE.Vector3;
  fase: number;
  velocidad: number;
  giro: THREE.Vector3;
};

const COLORES = {
  lima: 0xc6f135,
  indigo: 0x6366f1,
  indigoClaro: 0xa5b4fc,
  coral: 0xff7a59,
  cielo: 0x38bdf8,
  blanco: 0xf1f5f9,
};

export default function EscenaHero() {
  const contenedorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const contenedor = contenedorRef.current;
    if (!contenedor) return;

    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const celular = window.matchMedia("(max-width: 767px)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: !celular, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, celular ? 1.5 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.domElement.style.opacity = "0";
    renderer.domElement.style.transition = "opacity 1.2s ease";
    contenedor.appendChild(renderer.domElement);

    const escena = new THREE.Scene();
    const camara = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camara.position.set(0, 0, 14);

    // Luces: un relleno frío, una luz principal y dos de color que tiñen los bordes.
    escena.add(new THREE.HemisphereLight(0xb4bcff, 0x0b1220, 1.1));
    const principal = new THREE.DirectionalLight(0xffffff, 2.2);
    principal.position.set(5, 7, 8);
    escena.add(principal);
    const luzLima = new THREE.PointLight(COLORES.lima, 40, 30);
    luzLima.position.set(-7, -4, 5);
    escena.add(luzLima);
    const luzIndigo = new THREE.PointLight(COLORES.indigo, 60, 30);
    luzIndigo.position.set(7, 5, 3);
    escena.add(luzIndigo);

    const grupo = new THREE.Group();
    escena.add(grupo);

    const geometrias: THREE.BufferGeometry[] = [];
    const materiales: THREE.Material[] = [];

    // ---- Objetos -------------------------------------------------------
    const geoPelota = new THREE.IcosahedronGeometry(1, 4);
    const geoCostura = new THREE.TorusGeometry(1.005, 0.025, 8, 80);
    const geoAro = new THREE.TorusGeometry(1.5, 0.09, 20, 120);
    const geoCono = new THREE.ConeGeometry(0.55, 1.2, 40, 1, true);
    const geoBaseCono = new THREE.CylinderGeometry(0.85, 0.85, 0.08, 40);
    const geoMalla = new THREE.IcosahedronGeometry(1.25, 1);
    geometrias.push(geoPelota, geoCostura, geoAro, geoCono, geoBaseCono, geoMalla);

    const material = (color: number, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) => {
      const m = new THREE.MeshPhysicalMaterial({
        color,
        roughness: 0.35,
        metalness: 0.05,
        clearcoat: 0.6,
        clearcoatRoughness: 0.25,
        ...extra,
      });
      materiales.push(m);
      return m;
    };

    function pelota(color: number, costuras: number) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geoPelota, material(color)));
      // Las costuras le dan aire de pelota de vóley sin cargar texturas.
      const matCostura = material(costuras, { roughness: 0.6, clearcoat: 0 });
      for (let i = 0; i < 3; i++) {
        const c = new THREE.Mesh(geoCostura, matCostura);
        c.rotation.set(i === 0 ? Math.PI / 2 : 0, i === 1 ? Math.PI / 2 : 0, i * 0.6);
        g.add(c);
      }
      return g;
    }

    function aro(color: number) {
      return new THREE.Mesh(geoAro, material(color, { roughness: 0.25, metalness: 0.2 }));
    }

    function cono(color: number) {
      const g = new THREE.Group();
      const cuerpo = new THREE.Mesh(geoCono, material(color, { side: THREE.DoubleSide }));
      cuerpo.position.y = 0.6;
      const base = new THREE.Mesh(geoBaseCono, material(color));
      g.add(cuerpo, base);
      return g;
    }

    function malla(color: number) {
      const geo = new THREE.WireframeGeometry(geoMalla);
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.4 });
      geometrias.push(geo);
      materiales.push(mat);
      return new THREE.LineSegments(geo, mat);
    }

    // Posiciones en "unidades de pantalla" (-1 a 1); se escalan al tamaño real
    // en `ajustar`. En escritorio rodean la columna de texto sin taparla.
    type Spec = { crear: () => THREE.Object3D; x: number; y: number; z: number; escala: number; soloEscritorio?: boolean };
    const specs: Spec[] = [
      { crear: () => pelota(COLORES.lima, COLORES.indigo), x: 0.84, y: 0.6, z: -1, escala: 1.0 },
      { crear: () => aro(COLORES.indigo), x: 0.97, y: -0.08, z: -3, escala: 1.1 },
      { crear: () => cono(COLORES.coral), x: 0.62, y: -0.86, z: 0, escala: 0.85 },
      { crear: () => pelota(COLORES.blanco, COLORES.coral), x: -0.97, y: -0.9, z: -2, escala: 0.65 },
      { crear: () => aro(COLORES.lima), x: -1.02, y: 0.98, z: -4, escala: 0.7 },
      { crear: () => malla(COLORES.indigoClaro), x: 0.42, y: 0.95, z: -6, escala: 0.9 },
      { crear: () => pelota(COLORES.indigo, COLORES.lima), x: 0.36, y: 0.38, z: -7, escala: 0.6, soloEscritorio: true },
      { crear: () => cono(COLORES.lima), x: -0.12, y: -1.0, z: -3, escala: 0.55, soloEscritorio: true },
      { crear: () => aro(COLORES.coral), x: 0.24, y: -1.02, z: -5, escala: 0.7, soloEscritorio: true },
      { crear: () => malla(COLORES.lima), x: -1.08, y: 0.0, z: -7, escala: 1.3, soloEscritorio: true },
      { crear: () => pelota(COLORES.cielo, COLORES.blanco), x: 1.06, y: 0.3, z: -2, escala: 0.5, soloEscritorio: true },
    ];

    const flotantes: (Flotante & { spec: Spec })[] = specs
      .filter((s) => !(celular && s.soloEscritorio))
      .map((spec, i) => {
        const objeto = spec.crear();
        objeto.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        grupo.add(objeto);
        return {
          spec,
          objeto,
          base: new THREE.Vector3(),
          fase: i * 1.37,
          velocidad: 0.5 + ((i * 7) % 5) * 0.12,
          giro: new THREE.Vector3(0.15 + (i % 3) * 0.08, 0.2 + (i % 4) * 0.06, 0.05),
        };
      });

    // ---- Partículas ----------------------------------------------------
    const cantidad = celular ? 160 : 420;
    const posiciones = new Float32Array(cantidad * 3);
    const colores = new Float32Array(cantidad * 3);
    const paleta = [new THREE.Color(COLORES.lima), new THREE.Color(COLORES.indigoClaro), new THREE.Color(COLORES.blanco)];
    for (let i = 0; i < cantidad; i++) {
      posiciones[i * 3] = (Math.random() - 0.5) * 34;
      posiciones[i * 3 + 1] = (Math.random() - 0.5) * 22;
      posiciones[i * 3 + 2] = -Math.random() * 16;
      const c = paleta[i % paleta.length];
      colores.set([c.r, c.g, c.b], i * 3);
    }
    const geoParticulas = new THREE.BufferGeometry();
    geoParticulas.setAttribute("position", new THREE.BufferAttribute(posiciones, 3));
    geoParticulas.setAttribute("color", new THREE.BufferAttribute(colores, 3));
    const matParticulas = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    geometrias.push(geoParticulas);
    materiales.push(matParticulas);
    const particulas = new THREE.Points(geoParticulas, matParticulas);
    escena.add(particulas);

    // ---- Tamaño --------------------------------------------------------
    function ajustar() {
      const ancho = contenedor!.clientWidth;
      const alto = contenedor!.clientHeight;
      if (!ancho || !alto) return;
      renderer.setSize(ancho, alto, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camara.aspect = ancho / alto;
      camara.updateProjectionMatrix();

      for (const f of flotantes) {
        // Medio ancho y medio alto visibles a la profundidad del objeto.
        const distancia = camara.position.z - f.spec.z;
        const medioAlto = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2)) * distancia;
        const medioAncho = medioAlto * camara.aspect;
        // En vertical (celular) van a los bordes, lejos del texto.
        const vertical = camara.aspect < 1;
        // Arriba quedan a media altura y a medias fuera de pantalla, para no tapar
        // la barra ni el título.
        const y = vertical ? (f.spec.y > 0 ? 0.3 + f.spec.y * 0.2 : -0.45 + f.spec.y * 0.5) : f.spec.y;
        const x = vertical ? Math.sign(f.spec.x || 1) * 1.12 : f.spec.x;
        f.base.set(x * medioAncho, y * medioAlto, f.spec.z);
        f.objeto.position.copy(f.base);
        const escala = f.spec.escala * (camara.aspect < 1 ? 0.75 : 1);
        f.objeto.scale.setScalar(escala);
      }
    }
    ajustar();
    const observadorTamanio = new ResizeObserver(ajustar);
    observadorTamanio.observe(contenedor);

    // ---- Interacción ---------------------------------------------------
    const puntero = { x: 0, y: 0 };
    const suave = { x: 0, y: 0, scroll: 0 };
    function alMover(e: PointerEvent) {
      puntero.x = (e.clientX / window.innerWidth) * 2 - 1;
      puntero.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", alMover, { passive: true });

    // ---- Bucle ---------------------------------------------------------
    // Sólo avanza mientras se dibuja: al reanudar no hay saltos.
    const reloj = new THREE.Timer();
    let visible = true;
    let cuadro = 0;
    let primerCuadro = true;

    function dibujar() {
      reloj.update();
      const t = reloj.getElapsed();
      const scroll = Math.min(window.scrollY / window.innerHeight, 1.5);

      suave.x += (puntero.x - suave.x) * 0.04;
      suave.y += (puntero.y - suave.y) * 0.04;
      suave.scroll += (scroll - suave.scroll) * 0.08;

      for (const f of flotantes) {
        f.objeto.position.y = f.base.y + Math.sin(t * f.velocidad + f.fase) * 0.28 + suave.scroll * (1.2 + f.fase * 0.15);
        f.objeto.position.x = f.base.x + Math.cos(t * f.velocidad * 0.6 + f.fase) * 0.12;
        f.objeto.rotation.x += f.giro.x * 0.01;
        f.objeto.rotation.y += f.giro.y * 0.01;
        f.objeto.rotation.z += f.giro.z * 0.01;
      }

      grupo.rotation.y = suave.x * 0.18;
      grupo.rotation.x = suave.y * 0.1;
      particulas.rotation.y = t * 0.015 + suave.x * 0.08;
      particulas.position.y = suave.scroll * 2;

      renderer.render(escena, camara);
      if (primerCuadro) {
        primerCuadro = false;
        renderer.domElement.style.opacity = "1";
      }
    }

    function bucle() {
      cuadro = 0;
      if (!visible || document.hidden) return;
      dibujar();
      cuadro = requestAnimationFrame(bucle);
    }

    function arrancar() {
      if (reducirMovimiento) {
        dibujar();
        return;
      }
      if (cuadro) return;
      reloj.reset();
      cuadro = requestAnimationFrame(bucle);
    }

    const observadorVisible = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      if (visible) arrancar();
    });
    observadorVisible.observe(contenedor);

    const alCambiarPestania = () => {
      if (!document.hidden) arrancar();
    };
    document.addEventListener("visibilitychange", alCambiarPestania);

    arrancar();

    return () => {
      cancelAnimationFrame(cuadro);
      observadorTamanio.disconnect();
      observadorVisible.disconnect();
      window.removeEventListener("pointermove", alMover);
      document.removeEventListener("visibilitychange", alCambiarPestania);
      geometrias.forEach((g) => g.dispose());
      materiales.forEach((m) => m.dispose());
      reloj.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={contenedorRef} aria-hidden="true" className="absolute inset-0" />;
}
