export type Dificultad = 'MUY_FACIL' | 'FACIL' | 'MEDIA' | 'DIFICIL';

export interface IngredienteReceta {
  nombre: string;
  cantidad: string;          // '400g', '2 dientes'…
  enDespensa: boolean;
}

export interface Receta {
  id: number;
  nombre: string;
  descripcion: string;
  foto: string;              // foto de las tarjetas
  fotoDetalle: string;       // foto grande de la ficha
  minutos: number;
  dificultad: Dificultad;
  coste: string;             // 'Barato', 'Económico', 'Muy Barato'
  etiqueta: string;          // '90% Match', 'Tienes todo en la despensa'…
  completa: boolean;         // true = tienes todo (etiqueta verde) · false = falta algo (roja)
  calorias: number;
  proteinas: number;
  grasas: number;
  carbohidratos: number;
  ingredientes: IngredienteReceta[];
  pasos: string[];
  favorita: boolean;
  valoracion?: number;       // ★ 4.9
  votos?: number;
  guardadaEn?: string;       // nombre de la colección donde está guardada
}

// ─────────────────────────────────────────────────────────────────
//  Entrega 2 · Interfaces copiadas del JSON de la API
//  (Receta, IngredienteReceta… de arriba son los datos de la entrega 1
//   y se quitarán cuando todas las páginas usen la API)
// ─────────────────────────────────────────────────────────────────

/** Tarjeta de receta: GET /api/v1/recetas (RecetaTarjetaDto) */
export interface RecetaTarjeta {
  id: number;
  titulo: string;
  slug: string;
  imagenUrl: string | null;
  dificultad: string;          // 'MUY_FACIL', 'FACIL', 'MEDIA', 'DIFICIL'
  tiempoTotalMin: number | null;
  raciones: number;
  retirada: boolean;
}

export interface PreferenciasReceta {
  vegetariana: boolean;
  sinGluten: boolean;
  rapida: boolean;
  economica: boolean;
}

export interface LineaReceta {
  idIngrediente: number;
  ingrediente: string;
  cantidad: number;
  unidad: string;
  cantidadGramos: number | null;
  opcional: boolean;
  grupo: string | null;
  notas: string | null;
}

export interface PasoReceta {
  numero: number;
  descripcion: string;
  duracionMin: number | null;
}

export interface FotoDato {
  id: number;
  nombreOriginal: string;
  tipo: string;
  tamano: number;
  orden: number;
  portada: boolean;
  subidaEn: string;
  url: string;
}

/** Ficha completa: GET /api/v1/recetas/{id} (RecetaCompletaDto) */
export interface RecetaDetalle {
  id: number;
  titulo: string;
  slug: string;
  descripcion: string | null;
  imagenUrl: string | null;
  tipoPlato: string;
  tipoCocina: string | null;
  dificultad: string;
  raciones: number;
  tiempoPreparacionMin: number;
  tiempoCoccionMin: number | null;
  tiempoTotalMin: number | null;
  autor: string | null;
  retirada: boolean;
  costePorRacion: number | null;
  costeCompleto: boolean;
  caloriasPorRacion: number | null;
  caloriasCompletas: boolean;
  preferencias: PreferenciasReceta;
  ingredientes: LineaReceta[];
  pasos: PasoReceta[];
  fotos: FotoDato[];
}

/** Lo que se envía en POST y PUT /api/v1/recetas (RecetaPeticion) */
export interface IngredienteRecetaRequest {
  idIngrediente: number;
  cantidad: number;
  unidad: string;
  cantidadGramos?: number;
  opcional?: boolean;
  notas?: string;
  grupo?: string;
}

export interface PasoRecetaRequest {
  numero: number;
  descripcion: string;
  duracionMin?: number;
}

export interface RecetaRequest {
  titulo: string;
  descripcion: string;
  tipoPlato: string;
  tipoCocina: string;
  dificultad: string;
  raciones: number;
  tiempoPreparacionMin: number;
  tiempoCoccionMin: number;
  imagenUrl?: string;
  ingredientes: IngredienteRecetaRequest[];
  pasos: PasoRecetaRequest[];
}

/** Lo que se envía en POST /api/v1/recetas/buscar-por-ingredientes */
export interface BuscarPorIngredientesRequest {
  idsIngredientes: number[];
  vegetariana?: boolean;
  sinGluten?: boolean;
  rapida?: boolean;
  economica?: boolean;
}

/** Lo que llega de buscar-por-ingredientes (CoincidenciaDto) */
export interface Coincidencia {
  receta: RecetaTarjeta;
  porcentaje: number;
  ingredientesTotales: number;
  ingredientesPresentes: number;
  faltan: string[];
}
