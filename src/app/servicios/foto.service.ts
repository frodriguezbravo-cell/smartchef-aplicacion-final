import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { FotoDato } from '../modelos/receta';

@Service()
export class FotoService {
  private http = inject(HttpClient);

  subir(idReceta: number, archivo: File, portada: boolean): Observable<FotoDato> {
    const datos = new FormData();
    datos.append('fichero', archivo);
    const params = new HttpParams().set('portada', portada);
    return this.http.post<FotoDato>(`${environment.apiUrl}/recetas/${idReceta}/fotos`, datos, { params });
  }
}
