export type Dificultad = 'MUY_FACIL' | 'FACIL' | 'MEDIA' | 'DIFICIL';

export interface IngredienteReceta {
  nombre: string;
  cantidad: string;
  enDespensa: boolean;
}

export interface Receta {
  id: number;
  nombre: string;
  descripcion: string;
  foto: string;
  fotoDetalle: string;
  minutos: number;
  dificultad: Dificultad;
  coste: string;
  etiqueta: string;
  completa: boolean;
  calorias: number;
  proteinas: number;
  grasas: number;
  carbohidratos: number;
  ingredientes: IngredienteReceta[];
  pasos: string[];
  favorita: boolean;
  valoracion?: number;
  votos?: number;
  guardadaEn?: string;
}

export interface RecetaTarjeta {
  id: number;
  titulo: string;
  slug: string;
  imagenUrl: string | null;
  dificultad: string;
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

export interface BuscarPorIngredientesRequest {
  idsIngredientes: number[];
  vegetariana?: boolean;
  sinGluten?: boolean;
  rapida?: boolean;
  economica?: boolean;
}

export interface Coincidencia {
  receta: RecetaTarjeta;
  porcentaje: number;
  ingredientesTotales: number;
  ingredientesPresentes: number;
  faltan: string[];
}
