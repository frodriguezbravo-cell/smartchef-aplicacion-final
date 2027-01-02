import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { InformePopulares } from '../modelos/informe';

@Service()
export class InformeService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/informes`;

  recetasPopulares(limite: number): Observable<InformePopulares> {
    const params = new HttpParams().set('limite', limite);
    return this.http.get<InformePopulares>(`${this.url}/recetas-populares`, { params });
  }
}
