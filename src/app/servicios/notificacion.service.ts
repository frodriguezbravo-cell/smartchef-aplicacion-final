import { inject, Service, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pagina } from '../modelos/pagina';
import { NotificacionDato } from '../modelos/notificacion';

@Service()
export class NotificacionService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/notificaciones`;

  noLeidas = signal(0);
  ultimoAviso = signal('');

  listar(leida: boolean | null, pagina: number): Observable<Pagina<NotificacionDato>> {
    let params = new HttpParams()
      .set('pagina', pagina)
      .set('tamano', 20);
    if (leida !== null) {
      params = params.set('leida', leida);
    }
    return this.http.get<Pagina<NotificacionDato>>(this.url, { params });
  }

  marcarLeida(id: number): Observable<NotificacionDato> {
    return this.http.patch<NotificacionDato>(`${this.url}/${id}/leida`, {});
  }

  contarNoLeidas() {
    this.listar(false, 0).subscribe({
      next: p => {
        this.noLeidas.set(p.totalElementos);
        this.ultimoAviso.set(p.contenido[0]?.mensaje ?? '');
      },
      error: () => this.noLeidas.set(0),
    });
  }
}
