export interface UsuarioDato {
  id: number;
  email: string;
  username: string;
  nombre: string | null;
  rol: string;
}

export interface PreferenciasUsuario {
  vegetariana: boolean;
  sinGluten: boolean;
  rapida: boolean;
  economica: boolean;
}

export interface PreferenciasRequest {
  rapida: boolean;
  economica: boolean;
}
