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
