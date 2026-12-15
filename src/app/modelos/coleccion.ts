import { RecetaTarjeta } from './receta';

/** GET /api/v1/colecciones (ColeccionDto) */
export interface ColeccionDato {
  id: number;
  nombre: string;
  favoritas: boolean;
  recetas: RecetaTarjeta[];
}
