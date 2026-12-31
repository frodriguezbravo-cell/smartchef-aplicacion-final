import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonButton, IonSpinner } from '@ionic/angular';
import { NotificacionService } from '../../servicios/notificacion.service';
import { NotificacionDato } from '../../modelos/notificacion';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-notificaciones',
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonButton, IonSpinner, DatePipe, EstadoVacioComponent],
})
export class NotificacionesPage {
  private notificacionService = inject(NotificacionService);
  private router = inject(Router);

  notificaciones = signal<NotificacionDato[]>([]);
  cargando = signal(true);
  error = signal('');

  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');
    this.notificacionService.listar(null, 0).subscribe({
      next: p => {
        this.notificaciones.set(p.contenido);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar tus avisos');
        this.cargando.set(false);
      },
    });
  }

  abrir(n: NotificacionDato) {
    if (!n.leida) {
      this.notificacionService.marcarLeida(n.id).subscribe({
        next: actualizada => {
          this.notificaciones.update(lista => lista.map(x => x.id === actualizada.id ? actualizada : x));
          this.notificacionService.contarNoLeidas();
        },
      });
    }
    if (n.recurso === 'DESPENSA') this.router.navigateByUrl('/app/despensa');
    if (n.recurso === 'LISTA_COMPRA') this.router.navigateByUrl('/app/despensa/lista-compra');
    if (n.recurso === 'RECETA' && n.recursoId) this.router.navigate(['/app/inicio/receta', n.recursoId]);
  }

  icono(n: NotificacionDato): string {
    if (n.tipo === 'CADUCIDAD_PROXIMA') return 'warning-outline';
    if (n.tipo === 'RECETA_RETIRADA') return 'trash-outline';
    return 'pie-chart-outline';
  }
}
