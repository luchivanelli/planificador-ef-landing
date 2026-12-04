# Planificador EF · Landing

Landing para promocionar [Planificador EF](https://planificador-ef.vercel.app). Next.js 16 + Tailwind 4 + GSAP + Three.js.

## Uso

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera la página estática
```

## Configuración

| Variable | Para qué | Por defecto |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | URL de la app a la que llevan "Crear cuenta" e "Ingresar" | `https://planificador-ef.vercel.app` |

Los planes y precios están en `lib/sitio.ts`. Si cambian en la app (`lib/plan/limites.ts`), hay que actualizarlos acá también.

## Estructura

- `app/page.tsx`: arma la página con las secciones en orden.
- `components/secciones/`: cada sección (hero, funciones, recorrido, para quién, planes, preguntas, llamado final, pie). Son componentes de servidor.
- `components/Animaciones.tsx`: todas las animaciones GSAP. Las secciones marcan qué animar con atributos `data-*` (la lista está en el comentario del archivo).
- `components/three/`: la escena 3D del hero. Se carga aparte y sólo en el navegador, para que no frene la carga.
- `components/Navegacion.tsx`: barra fija, menú del celular y botón de registro fijo en el celular.

## Rendimiento y accesibilidad

- La página se genera estática.
- Three.js se descarga después del contenido, limita la resolución, usa menos objetos en el celular y deja de dibujar cuando el hero no está en pantalla.
- Con "reducir movimiento" activado en el sistema no hay animaciones y todo queda visible.
- Las preguntas frecuentes usan `<details>`: funcionan sin JavaScript.
