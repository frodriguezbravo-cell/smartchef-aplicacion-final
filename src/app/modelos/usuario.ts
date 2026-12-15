/** El usuario que devuelve la API en el login y el registro (UsuarioDto) */
export interface UsuarioDato {
  id: number;
  email: string;
  username: string;
  nombre: string | null;
  rol: string;                 // 'USUARIO', 'CHEF' o 'ADMIN'
}

/** GET /api/usuarios/{id}/preferencias (PreferenciasDto) */
export interface PreferenciasUsuario {
  vegetariana: boolean;
  sinGluten: boolean;
  rapida: boolean;
  economica: boolean;
}

/** Lo que se envía en PUT /api/usuarios/{id}/preferencias (PreferenciasPeticion) */
export interface PreferenciasRequest {
  rapida: boolean;
  economica: boolean;
}
