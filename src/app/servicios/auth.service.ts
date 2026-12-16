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

  /** Abre el trozo del medio del token (un JSON en base64) y lo devuelve.
   *  En nuestra API trae: sub (el email), id y rol. */
  private datosToken(): any {
    const token = this.token();
    if (!token) return null;
    const json = atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json);
  }

  /** El rol del usuario: 'USUARIO', 'CHEF' o 'ADMIN' (en el token se llama «rol», sin ROLE_) */
  rol(): string | null {
    return this.datosToken()?.rol ?? null;
  }

  tieneRol(rol: string): boolean {
    return this.rol() === rol;
  }

  /** El id del usuario: lo necesitan las rutas antiguas /api/usuarios/{id}/… */
  idUsuario(): number | null {
    return this.datosToken()?.id ?? null;
  }
}
