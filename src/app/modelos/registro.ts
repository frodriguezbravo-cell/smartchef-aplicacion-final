import { RecetaTarjeta } from './receta';

export type MomentoComida = 'DESAYUNO' | 'COMIDA' | 'CENA';

/** Una comida registrada (RegistroDto) */
export interface RegistroDato {
  id: number;
  fecha: string;               // '2026-12-15'
  momento: MomentoComida;
  receta: RecetaTarjeta | null;
  descripcion: string | null;
  raciones: number | null;
  calorias: number | null;
}

/** Lo que se envía en POST /api/v1/registros (RegistroPeticion) */
export interface RegistroRequest {
  fecha: string;
  momento: MomentoComida;
  idReceta: number | null;     // si es una receta de la app
  descripcion: string;         // si se escribe a mano
  raciones: number;
  calorias: number | null;
  descontarDespensa: boolean;
}

/** Un día de GET /api/v1/registros/semana (DiaSemanaDto) */
export interface DiaSemana {
  fecha: string;
  calorias: number;
  comidas: RegistroDato[];
}

/** GET /api/v1/registros/semana?fecha= (SemanaDto) */
export interface Semana {
  desde: string;
  hasta: string;
  caloriasTotales: number;
  dias: DiaSemana[];
}
