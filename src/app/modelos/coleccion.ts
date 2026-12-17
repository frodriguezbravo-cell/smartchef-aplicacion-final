import { RecetaTarjeta } from './receta';

export interface ColeccionDato {
  id: number;
  nombre: string;
  favoritas: boolean;
  recetas: RecetaTarjeta[];
}
