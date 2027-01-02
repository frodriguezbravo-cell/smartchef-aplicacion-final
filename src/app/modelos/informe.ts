export interface RecetaPopular {
  idReceta: number;
  titulo: string;
  total: number;
}

export interface InformePopulares {
  desde: string;
  hasta: string;
  masCocinadas: RecetaPopular[];
  masGuardadas: RecetaPopular[];
}
