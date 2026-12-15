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
  caducidad: string;         // fecha en formato ISO: '2026-10-15'
  vence: string;             // texto que se enseña: 'Vence mañana'
}

export interface ItemCompra {
  id: number;
  nombre: string;
  categoria: string;
  cantidad: number;
  comprado: boolean;
}

// ─────────────────────────────────────────────────────────────────
//  Entrega 2 · Interfaces copiadas del JSON de la API
// ─────────────────────────────────────────────────────────────────

/** Una línea de GET /api/v1/despensa (LineaDespensaDto) */
export interface LineaDespensa {
  idIngrediente: number;
  ingrediente: string;
  cantidad: number;
  unidad: string;
  fechaCaducidad: string | null;   // '2026-12-20'
  diasParaCaducar: number | null;
  estado: string;
}

/** Lo que se envía en PUT /api/v1/despensa/{ingredienteId} (DespensaPeticion).
 *  Si la cantidad es 0, la API quita el ingrediente y responde 204. */
export interface DespensaRequest {
  cantidad: number;
  unidad: string;
  fechaCaducidad: string | null;
}

/** Una línea de la lista de la compra (LineaCompraDto) */
export interface LineaCompra {
  id: number;
  idIngrediente: number;
  descripcion: string;
  cantidad: number;
  unidad: string;
  receta: string | null;
  comprado: boolean;
}

/** Lo que devuelven POST /listas-compra/desde-receta y PATCH /listas-compra/{id}/cerrar */
export interface ListaCompraDato {
  id: number;
  nombre: string;
  estado: string;
  lineas: LineaCompra[];
}

/** Lo que se envía en POST /api/v1/listas-compra/desde-receta */
export interface ListaDesdeRecetaRequest {
  idReceta: number;
  raciones: number;
}

/** GET /api/usuarios/{idUsuario}/listas-compra (controlador antiguo, sin v1) */
export interface ListaResumen {
  id: number;
  nombre: string;
  completada: boolean;
  totalLineas: number;
  pendientes: number;
}

/** GET /api/usuarios/{idUsuario}/listas-compra/{idLista} (controlador antiguo) */
export interface ListaDetalle {
  id: number;
  nombre: string;
  completada: boolean;
  lineas: LineaCompra[];
}
