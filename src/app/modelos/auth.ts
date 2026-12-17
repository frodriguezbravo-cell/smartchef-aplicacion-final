import { UsuarioDato } from './usuario';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegistroRequest {
  email: string;
  username: string;
  password: string;
  nombre: string;
}

export interface TokenRespuesta {
  token: string;
  tipo: string;
  expiraEnSegundos: number;
  usuario: UsuarioDato;
}
