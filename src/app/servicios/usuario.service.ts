import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PreferenciasRequest, PreferenciasUsuario } from '../modelos/usuario';

@Service()
export class UsuarioService {
  private http = inject(HttpClient);
  private url = `${environment.apiAntiguaUrl}/usuarios`;

  preferencias(idUsuario: number): Observable<PreferenciasUsuario> {
    return this.http.get<PreferenciasUsuario>(`${this.url}/${idUsuario}/preferencias`);
  }

  actualizarPreferencias(idUsuario: number, datos: PreferenciasRequest): Observable<PreferenciasUsuario> {
    return this.http.put<PreferenciasUsuario>(`${this.url}/${idUsuario}/preferencias`, datos);
  }
}
