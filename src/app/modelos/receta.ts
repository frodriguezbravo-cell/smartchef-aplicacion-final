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
