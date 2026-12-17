import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  LineaCompra, ListaCompraDato, ListaDesdeRecetaRequest, ListaDetalle, ListaResumen,
} from '../modelos/despensa';

@Service()
export class ListaCompraService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/listas-compra`;
  private urlAntigua = `${environment.apiAntiguaUrl}/usuarios`;

  desdeReceta(datos: ListaDesdeRecetaRequest): Observable<ListaCompraDato> {
    return this.http.post<ListaCompraDato>(`${this.url}/desde-receta`, datos);
  }

  cerrar(id: number): Observable<ListaCompraDato> {
    return this.http.patch<ListaCompraDato>(`${this.url}/${id}/cerrar`, {});
  }

  listar(idUsuario: number): Observable<ListaResumen[]> {
    return this.http.get<ListaResumen[]>(`${this.urlAntigua}/${idUsuario}/listas-compra`);
  }

  obtener(idUsuario: number, idLista: number): Observable<ListaDetalle> {
    return this.http.get<ListaDetalle>(`${this.urlAntigua}/${idUsuario}/listas-compra/${idLista}`);
  }

  marcarComprado(idUsuario: number, idLista: number, idLinea: number, comprado: boolean): Observable<LineaCompra> {
    return this.http.patch<LineaCompra>(
      `${this.urlAntigua}/${idUsuario}/listas-compra/${idLista}/lineas/${idLinea}`,
      { comprado: comprado });
  }
}
