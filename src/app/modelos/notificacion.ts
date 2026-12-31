export type TipoNotificacion = 'CADUCIDAD_PROXIMA' | 'RESUMEN_SEMANAL' | 'RECETA_RETIRADA';
export type RecursoNotificacion = 'DESPENSA' | 'RECETA' | 'LISTA_COMPRA';

export interface NotificacionDato {
  id: number;
  tipo: TipoNotificacion;
  mensaje: string;
  recurso: RecursoNotificacion | null;
  recursoId: number | null;
  leida: boolean;
  creadaEn: string;
}
