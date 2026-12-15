import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PreferenciasRequest, PreferenciasUsuario } from '../modelos/usuario';

@Service()
export class UsuarioService {
  private http = inject(HttpClient);
  private url = `${environment.apiAntiguaUrl}/usuarios`;   // → /api/usuarios (no hay /usuarios/me)

  /** GET /api/usuarios/{id}/preferencias */
  preferencias(idUsuario: number): Observable<PreferenciasUsuario> {
    return this.http.get<PreferenciasUsuario>(`${this.url}/${idUsuario}/preferencias`);
  }

  /** PUT /api/usuarios/{id}/preferencias */
  actualizarPreferencias(idUsuario: number, datos: PreferenciasRequest): Observable<PreferenciasUsuario> {
    return this.http.put<PreferenciasUsuario>(`${this.url}/${idUsuario}/preferencias`, datos);
  }
}
