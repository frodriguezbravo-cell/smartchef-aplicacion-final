import { RecetaTarjeta } from './receta';

export type MomentoComida = 'DESAYUNO' | 'COMIDA' | 'CENA';

export interface RegistroDato {
  id: number;
  fecha: string;
  momento: MomentoComida;
  receta: RecetaTarjeta | null;
  descripcion: string | null;
  raciones: number | null;
  calorias: number | null;
}

export interface RegistroRequest {
  fecha: string;
  momento: MomentoComida;
  idReceta: number | null;
  descripcion: string;
  raciones: number;
  calorias: number | null;
  descontarDespensa: boolean;
}

export interface DiaSemana {
  fecha: string;
  calorias: number;
  comidas: RegistroDato[];
}

export interface Semana {
  desde: string;
  hasta: string;
  caloriasTotales: number;
  dias: DiaSemana[];
}
