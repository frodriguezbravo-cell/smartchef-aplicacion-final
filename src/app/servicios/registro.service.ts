import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { RegistroDato, RegistroRequest, Semana } from '../modelos/registro';

@Service()
export class RegistroService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/registros`;   // → /api/v1/registros

  /** POST /registros: registrar lo cocinado */
  crear(datos: RegistroRequest): Observable<RegistroDato> {
    return this.http.post<RegistroDato>(this.url, datos);
  }

  /** GET /registros/semana?fecha=2026-12-15 (sin fecha: la semana actual) */
  semana(fecha: string): Observable<Semana> {
    let params = new HttpParams();
    if (fecha) {
      params = params.set('fecha', fecha);
    }
    return this.http.get<Semana>(`${this.url}/semana`, { params });
  }
}
