import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { DespensaRequest, LineaDespensa } from '../modelos/despensa';

@Service()
export class DespensaService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/despensa`;   // → /api/v1/despensa

  /** GET /despensa (la API sabe de quién es por el token) */
  listar(): Observable<LineaDespensa[]> {
    return this.http.get<LineaDespensa[]>(this.url);
  }

  /** PUT /despensa/{ingredienteId}: añade o cambia la cantidad (0 = quitar) */
  guardar(idIngrediente: number, datos: DespensaRequest): Observable<LineaDespensa | null> {
    return this.http.put<LineaDespensa | null>(`${this.url}/${idIngrediente}`, datos);
  }
}
