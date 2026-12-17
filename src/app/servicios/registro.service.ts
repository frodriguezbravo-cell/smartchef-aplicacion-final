import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { RegistroDato, RegistroRequest, Semana } from '../modelos/registro';

@Service()
export class RegistroService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/registros`;

  crear(datos: RegistroRequest): Observable<RegistroDato> {
    return this.http.post<RegistroDato>(this.url, datos);
  }

  semana(fecha: string): Observable<Semana> {
    let params = new HttpParams();
    if (fecha) {
      params = params.set('fecha', fecha);
    }
    return this.http.get<Semana>(`${this.url}/semana`, { params });
  }
}
