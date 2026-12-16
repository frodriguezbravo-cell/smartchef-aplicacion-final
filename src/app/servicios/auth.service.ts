import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginRequest, RegistroRequest, TokenRespuesta } from '../modelos/auth';
import { UsuarioDato } from '../modelos/usuario';

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/auth`;   // → /api/v1/auth

  /** POST /auth/login → la API devuelve el token */
  login(datos: LoginRequest): Observable<TokenRespuesta> {
    return this.http.post<TokenRespuesta>(`${this.url}/login`, datos);
  }

  /** POST /auth/registro → crea el usuario con el rol USUARIO */
  registro(datos: RegistroRequest): Observable<UsuarioDato> {
    return this.http.post<UsuarioDato>(`${this.url}/registro`, datos);
  }

  // El token se guarda en localStorage: no se borra al recargar (F12 → Aplicación)
  guardarToken(token: string) { localStorage.setItem('token', token); }
  token(): string | null { return localStorage.getItem('token'); }
  logueado(): boolean { return this.token() !== null; }
  cerrarSesion() { localStorage.removeItem('token'); }
}
