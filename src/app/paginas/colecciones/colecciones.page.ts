import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon, IonItem, IonLabel, IonThumbnail, IonSpinner, IonButton } from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { ColeccionService } from '../../servicios/coleccion.service';
import { ColeccionDato } from '../../modelos/coleccion';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-colecciones',
  templateUrl: './colecciones.page.html',
  styleUrls: ['./colecciones.page.scss'],
  imports: [IonContent, IonIcon, IonItem, IonLabel, IonThumbnail, IonSpinner, IonButton, RouterLink,
            EstadoVacioComponent],
})
export class ColeccionesPage {
  private coleccionService = inject(ColeccionService);
  authService = inject(AuthService);

  colecciones = signal<ColeccionDato[]>([]);
  cargando = signal(true);
  error = signal('');

  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');
    this.coleccionService.listar().subscribe({
      next: lista => {
        this.colecciones.set(lista);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar tus colecciones');
        this.cargando.set(false);
      },
    });
  }

  foto(c: ColeccionDato): string {
    return c.recetas[0]?.imagenUrl ?? 'assets/fotos/guiso-pasta.jpg';
  }
}
