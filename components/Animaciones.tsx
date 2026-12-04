"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Todas las animaciones de la landing en un solo lugar. Las secciones son
 * componentes de servidor y sólo marcan qué animar con atributos `data-*`:
 *
 * - `data-hero`: entra en la animación inicial del hero (en orden).
 * - `data-linea`: línea del título que sube desde abajo de su máscara.
 * - `data-revelar`: aparece al entrar en pantalla.
 * - `data-revelar-grupo`: sus hijos aparecen escalonados.
 * - `data-paralaje="0.15"`: se desplaza más lento (o más rápido) que el scroll.
 * - `data-contador="30"`: el número cuenta hasta ese valor.
 * - `data-horizontal` + `data-pista`: la sección queda fija y la pista se
 *   desliza de costado (sólo en pantallas anchas).
 * - `data-trazo`: un path SVG que se dibuja con el scroll.
 * - `data-acercar`: crece y se redondea al entrar (el llamado final).
 * - `data-flotar`: flota suavemente para siempre.
 * - `data-magnetico`: el botón sigue un poco al puntero.
 *
 * Con "reducir movimiento" no se anima nada y todo queda visible.
 */
export default function Animaciones() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        movimiento: "(prefers-reduced-motion: no-preference)",
        ancho: "(min-width: 1024px)",
        punteroFino: "(hover: hover) and (pointer: fine)",
      },
      (contexto) => {
        const { movimiento, ancho, punteroFino } = contexto.conditions as Record<string, boolean>;
        // Lo que no es de GSAP (escuchas de eventos) se limpia a mano cuando
        // cambia una condición; GSAP revierte sus animaciones solo.
        const limpiezas: (() => void)[] = [];
        if (!movimiento) {
          gsap.set("[data-hero]", { autoAlpha: 1 });
          return;
        }

        // ---- Hero -----------------------------------------------------
        // Siempre `fromTo` con el estado final explícito: un `from` toma como
        // final lo que encuentra, y si el efecto corre dos veces (StrictMode,
        // recarga en caliente) puede encontrar el elemento todavía oculto.
        const visible = { autoAlpha: 1, y: 0, yPercent: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1 };
        const hero = gsap.timeline({ defaults: { ease: "power4.out" } });
        hero
          .set("[data-hero]", { autoAlpha: 1 })
          .fromTo("[data-hero='insignia']", { y: 20, autoAlpha: 0 }, { ...visible, duration: 0.7 })
          .fromTo("[data-linea]", { yPercent: 115, rotate: 3 }, { ...visible, duration: 1.1, stagger: 0.09 }, "-=0.45")
          .fromTo("[data-hero='bajada']", { y: 24, autoAlpha: 0 }, { ...visible, duration: 0.8 }, "-=0.7")
          .fromTo("[data-hero='acciones'] > *", { y: 20, autoAlpha: 0 }, { ...visible, duration: 0.7, stagger: 0.08 }, "-=0.6")
          .fromTo("[data-hero='garantias'] > *", { y: 12, autoAlpha: 0 }, { ...visible, duration: 0.5, stagger: 0.06 }, "-=0.5")
          .fromTo(
            "[data-hero='maqueta']",
            { y: 80, rotateX: 18, rotateY: -12, scale: 0.92, autoAlpha: 0 },
            { ...visible, duration: 1.4, ease: "expo.out" },
            "-=1.1"
          )
          .fromTo(
            "[data-hero='chip']",
            { scale: 0.6, autoAlpha: 0 },
            { ...visible, duration: 0.6, stagger: 0.12, ease: "back.out(2)" },
            "-=0.8"
          );

        gsap.utils.toArray<HTMLElement>("[data-flotar]").forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 ? 10 : -12,
            force3D: true,
            duration: 3 + i * 0.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });

        // ---- Apariciones ---------------------------------------------
        gsap.utils.toArray<HTMLElement>("[data-revelar]").forEach((el) => {
          gsap.fromTo(el, { y: 48, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-revelar-grupo]").forEach((grupo) => {
          gsap.fromTo(grupo.children, { y: 56, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: grupo, start: "top 85%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-paralaje]").forEach((el) => {
          const factor = Number(el.dataset.paralaje) || 0.15;
          gsap.to(el, {
            yPercent: -100 * factor,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-contador]").forEach((el) => {
          const valor = { n: 0 };
          const hasta = Number(el.dataset.contador) || 0;
          gsap.to(valor, {
            n: hasta,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = Math.round(valor.n).toLocaleString("es-AR");
            },
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // ---- Recorrido horizontal ------------------------------------
        if (ancho) {
          gsap.utils.toArray<HTMLElement>("[data-horizontal]").forEach((seccion) => {
            const pista = seccion.querySelector<HTMLElement>("[data-pista]");
            if (!pista) return;
            const distancia = () => Math.max(0, pista.scrollWidth - window.innerWidth);
            const barra = seccion.querySelector<HTMLElement>("[data-progreso]");

            const tween = gsap.to(pista, {
              x: () => -distancia(),
              ease: "none",
              scrollTrigger: {
                trigger: seccion,
                start: "top top",
                end: () => `+=${distancia()}`,
                pin: true,
                scrub: 0.8,
                invalidateOnRefresh: true,
                anticipatePin: 1,
                onUpdate: (st) => {
                  if (barra) barra.style.transform = `scaleX(${st.progress})`;
                },
              },
            });

            // Cada panel se "enciende" cuando llega al centro.
            pista.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel) => {
              gsap.fromTo(panel.querySelectorAll("[data-panel-contenido]"), { y: 40, autoAlpha: 0 }, {
                y: 0,
                autoAlpha: 1,
                stagger: 0.08,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: "left 75%",
                  once: true,
                },
              });
            });
          });
        }

        // ---- Trazos SVG ----------------------------------------------
        gsap.utils.toArray<SVGPathElement>("[data-trazo]").forEach((path) => {
          const largo = path.getTotalLength();
          gsap.set(path, { strokeDasharray: largo, strokeDashoffset: largo });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: path.closest("section") ?? path,
              start: "top 70%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          });
        });

        // ---- Llamado final -------------------------------------------
        gsap.utils.toArray<HTMLElement>("[data-acercar]").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.88, borderRadius: "4rem" },
            {
              scale: 1,
              borderRadius: "2rem",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: true },
            }
          );
        });

        // ---- Botones magnéticos --------------------------------------
        if (punteroFino) {
          gsap.utils.toArray<HTMLElement>("[data-magnetico]").forEach((boton) => {
            const x = gsap.quickTo(boton, "x", { duration: 0.5, ease: "power3.out" });
            const y = gsap.quickTo(boton, "y", { duration: 0.5, ease: "power3.out" });
            const mover = (e: PointerEvent) => {
              const r = boton.getBoundingClientRect();
              x((e.clientX - (r.left + r.width / 2)) * 0.25);
              y((e.clientY - (r.top + r.height / 2)) * 0.35);
            };
            const soltar = () => {
              x(0);
              y(0);
            };
            boton.addEventListener("pointermove", mover);
            boton.addEventListener("pointerleave", soltar);
            limpiezas.push(() => {
              boton.removeEventListener("pointermove", mover);
              boton.removeEventListener("pointerleave", soltar);
            });
          });
        }

        return () => limpiezas.forEach((f) => f());
      }
    );

    // Brillo de las tarjetas: una sola escucha para toda la página.
    const brillo = (e: PointerEvent) => {
      const tarjeta = (e.target as Element | null)?.closest?.<HTMLElement>(".tarjeta");
      if (!tarjeta) return;
      const r = tarjeta.getBoundingClientRect();
      tarjeta.style.setProperty("--x", `${e.clientX - r.left}px`);
      tarjeta.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", brillo, { passive: true });

    // Las fuentes cambian la altura del texto: se recalculan los disparadores.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("pointermove", brillo);
      mm.revert();
    };
  }, []);

  return null;
}
