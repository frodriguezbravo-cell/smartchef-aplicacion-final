import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pagina } from '../modelos/pagina';
import {
  BuscarPorIngredientesRequest, Coincidencia, RecetaDetalle, RecetaRequest, RecetaTarjeta,
} from '../modelos/receta';

@Service()
export class RecetaService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/recetas`;

  buscar(texto: string, dificultad: string, pagina: number): Observable<Pagina<RecetaTarjeta>> {
    let params = new HttpParams()
      .set('pagina', pagina)
      .set('tamano', 20);
    if (texto) {
      params = params.set('texto', texto);
    }
    if (dificultad) {
      params = params.set('dificultad', dificultad);
    }
    return this.http.get<Pagina<RecetaTarjeta>>(this.url, { params });
  }

  obtener(id: number): Observable<RecetaDetalle> {
    return this.http.get<RecetaDetalle>(`${this.url}/${id}`);
  }

  crear(datos: RecetaRequest): Observable<RecetaDetalle> {
    return this.http.post<RecetaDetalle>(this.url, datos);
  }

  actualizar(id: number, datos: RecetaRequest): Observable<RecetaDetalle> {
    return this.http.put<RecetaDetalle>(`${this.url}/${id}`, datos);
  }

  retirar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  buscarPorIngredientes(datos: BuscarPorIngredientesRequest): Observable<Coincidencia[]> {
    return this.http.post<Coincidencia[]>(`${this.url}/buscar-por-ingredientes`, datos);
  }
}
