import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ColeccionDato } from '../modelos/coleccion';

@Service()
export class ColeccionService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/colecciones`;   // → /api/v1/colecciones

  /** GET /colecciones: mis colecciones con sus recetas */
  listar(): Observable<ColeccionDato[]> {
    return this.http.get<ColeccionDato[]>(this.url);
  }

  /** PUT /colecciones/{nombre}/recetas/{recetaId}: guarda (y crea la colección si no existe).
   *  Los favoritos serán la colección «Favoritos». */
  guardarReceta(nombre: string, recetaId: number): Observable<ColeccionDato> {
    return this.http.put<ColeccionDato>(
      `${this.url}/${encodeURIComponent(nombre)}/recetas/${recetaId}`, {});
  }
}
