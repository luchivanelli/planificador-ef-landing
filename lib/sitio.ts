/**
 * Datos compartidos de la landing. Los links van a la app: la URL se puede
 * cambiar con NEXT_PUBLIC_APP_URL sin tocar código.
 */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://planificador-ef.vercel.app").replace(
  /\/+$/,
  ""
);

export const URL_REGISTRO = `${APP_URL}/registro`;
export const URL_LOGIN = `${APP_URL}/login`;

export const SECCIONES = [
  { id: "funciones", etiqueta: "Funciones" },
  { id: "recorrido", etiqueta: "Cómo funciona" },
  { id: "planes", etiqueta: "Planes" },
  { id: "preguntas", etiqueta: "Preguntas" },
] as const;

/** Los mismos planes y precios que la app (`lib/plan/limites.ts`). */
export const PLANES = [
  {
    id: "gratis",
    nombre: "Gratis",
    precio: 0,
    bajada: "Para empezar a planificar hoy.",
    beneficios: [
      "1 curso",
      "Hasta 30 juegos propios en tu banco",
      "Planificación anual, unidades y clases",
      "Asistencia y plan de clase en pantalla",
    ],
    cta: "Crear cuenta gratis",
    destacado: false,
  },
  {
    id: "estudiante",
    nombre: "Estudiante",
    precio: 4999,
    bajada: "Para estudiantes de Educación Física que hacen sus prácticas.",
    beneficios: [
      "Hasta 3 cursos",
      "Hasta 100 juegos propios en tu banco",
      "Evaluación con rúbricas en cada clase",
      "PDF del plan de clase y la asistencia",
    ],
    cta: "Empezar como estudiante",
    destacado: false,
  },
  {
    id: "docente",
    nombre: "Docente",
    precio: 7999,
    bajada: "Para docentes con varios cursos: todo ilimitado.",
    beneficios: [
      "Cursos y juegos ilimitados",
      "Evaluación con rúbricas en cada clase",
      "Informe general con nota sugerida por alumno",
      "Todas las descargas en PDF",
    ],
    cta: "Probar 14 días gratis",
    destacado: true,
  },
] as const;

export function pesos(valor: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(valor);
}
