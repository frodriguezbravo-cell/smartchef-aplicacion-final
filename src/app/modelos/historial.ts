export interface Comida {
  id: number;
  momento: 'Desayuno' | 'Almuerzo' | 'Merienda' | 'Cena';
  nombre: string;
  emoji: string;
  kcal: number;
  recetaId?: number;
}

export interface Coleccion {
  id: number;
  nombre: string;
  foto: string;
  total: number;             // recetas guardadas
  recetas: number[];         // ids de las recetas
}

export interface Usuario {
  nombre: string;
  nombreCorto: string;
  email: string;
  foto: string;
  fotoChef: string;
  hogar: string;
  foco: string;
  preferencias: { nombre: string; valor: string }[];
}
