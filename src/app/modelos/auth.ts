import { UsuarioDato } from './usuario';

/** Lo que se envía en POST /api/v1/auth/login (LoginPeticion) */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Lo que se envía en POST /api/v1/auth/registro (RegistroUsuarioPeticion).
 *  username: entre 3 y 50 caracteres, solo letras, números, punto, guion y guion bajo. */
export interface RegistroRequest {
  email: string;
  username: string;
  password: string;
  nombre: string;
}

/** Lo que devuelve el login (TokenDto) */
export interface TokenRespuesta {
  token: string;
  tipo: string;                // 'Bearer'
  expiraEnSegundos: number;    // 3600 → el token caduca en 60 minutos
  usuario: UsuarioDato;
}
