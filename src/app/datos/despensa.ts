import { Categoria, IngredienteDespensa, ItemCompra } from '../modelos/despensa';

export const CATEGORIAS: Categoria[] = [
  { nombre: 'Verdulería', emoji: '🥬' },
  { nombre: 'Carnicería', emoji: '🥩' },
  { nombre: 'Despensa', emoji: '🫙' },
  { nombre: 'Lácteos', emoji: '🥛' },
  { nombre: 'Otros', emoji: '🛒' },
];

export const DESPENSA: IngredienteDespensa[] = [
  { id: 1, nombre: 'Pechuga de Pollo', cantidad: 400, unidad: 'g', categoria: 'Carnicería',
    caducidad: '2026-10-15', vence: 'Vence mañana' },
  { id: 2, nombre: 'Tomates Cherry', cantidad: 250, unidad: 'g', categoria: 'Verdulería',
    caducidad: '2026-10-15', vence: 'Vence mañana' },
  { id: 3, nombre: 'Pasta Fusilli', cantidad: 1, unidad: 'kg', categoria: 'Despensa',
    caducidad: '2026-12-14', vence: 'Vence en 2 meses' },
  { id: 4, nombre: 'Ajo Fresco', cantidad: 3, unidad: 'unidades', categoria: 'Verdulería',
    caducidad: '2026-10-24', vence: 'Vence en 10 días' },
];

export const LISTA_COMPRA: ItemCompra[] = [
  { id: 1, nombre: 'Tomates Cherry', categoria: 'Verdulería', cantidad: 1, comprado: true },
  { id: 2, nombre: 'Albahaca Fresca', categoria: 'Verdulería', cantidad: 2, comprado: false },
  { id: 3, nombre: 'Pechuga de Pollo', categoria: 'Carnicería', cantidad: 1, comprado: false },
];

// Lo que sugiere el buscador a partir de la despensa
export const SUGERENCIAS = ['Albahaca', 'Cebolla', 'Pasta', 'Ajo', 'Arroz', 'Pimiento', 'Queso'];
