import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginRequest, RegistroRequest, TokenRespuesta } from '../modelos/auth';
import { UsuarioDato } from '../modelos/usuario';

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/auth`;

  login(datos: LoginRequest): Observable<TokenRespuesta> {
    return this.http.post<TokenRespuesta>(`${this.url}/login`, datos);
  }

  registro(datos: RegistroRequest): Observable<UsuarioDato> {
    return this.http.post<UsuarioDato>(`${this.url}/registro`, datos);
  }

  guardarToken(token: string) { localStorage.setItem('token', token); }
  token(): string | null { return localStorage.getItem('token'); }
  logueado(): boolean { return this.token() !== null; }
  cerrarSesion() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }

  guardarUsuario(usuario: UsuarioDato) { localStorage.setItem('usuario', JSON.stringify(usuario)); }

  usuario(): UsuarioDato | null {
    const json = localStorage.getItem('usuario');
    return json ? JSON.parse(json) : null;
  }

  nombreCorto(): string {
    const u = this.usuario();
    return (u?.nombre || u?.username || '').split(' ')[0];
  }

  private datosToken(): any {
    const token = this.token();
    if (!token) return null;
    const json = atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json);
  }

  rol(): string | null {
    return this.datosToken()?.rol ?? null;
  }

  tieneRol(rol: string): boolean {
    return this.rol() === rol;
  }

  idUsuario(): number | null {
    return this.datosToken()?.id ?? null;
  }
}
