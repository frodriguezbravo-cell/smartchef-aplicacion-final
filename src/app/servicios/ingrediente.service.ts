import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pagina } from '../modelos/pagina';
import { IngredienteDato } from '../modelos/ingrediente';

@Service()
export class IngredienteService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/ingredientes`;   // → /api/v1/ingredientes

  /** GET /ingredientes?texto=…&pagina=…&tamano=20 (paginado: se lee p.contenido) */
  buscar(texto: string, pagina: number): Observable<Pagina<IngredienteDato>> {
    let params = new HttpParams()
      .set('pagina', pagina)
      .set('tamano', 20);
    if (texto) {
      params = params.set('texto', texto);
    }
    return this.http.get<Pagina<IngredienteDato>>(this.url, { params });
  }
}
