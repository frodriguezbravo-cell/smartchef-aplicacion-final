export interface Categoria {
  nombre: string;
  emoji: string;
}

export interface IngredienteDespensa {
  id: number;
  nombre: string;
  cantidad: number;
  unidad: 'g' | 'kg' | 'ml' | 'l' | 'unidades';
  categoria: string;
  caducidad: string;
  vence: string;
}

export interface ItemCompra {
  id: number;
  nombre: string;
  categoria: string;
  cantidad: number;
  comprado: boolean;
}

export interface LineaDespensa {
  idIngrediente: number;
  ingrediente: string;
  cantidad: number;
  unidad: string;
  fechaCaducidad: string | null;
  diasParaCaducar: number | null;
  estado: string;
}

export interface DespensaRequest {
  cantidad: number;
  unidad: string;
  fechaCaducidad: string | null;
}

export interface LineaCompra {
  id: number;
  idIngrediente: number;
  descripcion: string;
  cantidad: number;
  unidad: string;
  receta: string | null;
  comprado: boolean;
}

export interface ListaCompraDato {
  id: number;
  nombre: string;
  estado: string;
  lineas: LineaCompra[];
}

export interface ListaDesdeRecetaRequest {
  idReceta: number;
  raciones: number;
}

export interface ListaResumen {
  id: number;
  nombre: string;
  completada: boolean;
  totalLineas: number;
  pendientes: number;
}

export interface ListaDetalle {
  id: number;
  nombre: string;
  completada: boolean;
  lineas: LineaCompra[];
}
