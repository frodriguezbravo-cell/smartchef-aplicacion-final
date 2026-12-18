import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonChip, IonBackButton, IonIcon, IonSpinner } from '@ionic/angular';
import { ColeccionService } from '../../servicios/coleccion.service';
import { RecetaTarjeta } from '../../modelos/receta';
import { TarjetaMiniComponent } from '../../componentes/tarjeta-mini/tarjeta-mini.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss'],
  imports: [IonContent, IonChip, IonBackButton, IonIcon, IonSpinner, RouterLink,
            TarjetaMiniComponent, EstadoVacioComponent],
})
export class FavoritosPage {
  private coleccionService = inject(ColeccionService);

  recetas = signal<RecetaTarjeta[]>([]);
  cargando = signal(true);
  error = signal('');
  filtro = 'TODOS';

  ionViewWillEnter() {
    this.cargando.set(true);
    this.error.set('');
    this.coleccionService.listar().subscribe({
      next: colecciones => {
        this.recetas.set(colecciones.find(c => c.favoritas)?.recetas ?? []);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar tus favoritos');
        this.cargando.set(false);
      },
    });
  }

  recetasVisibles(): RecetaTarjeta[] {
    if (this.filtro === 'RAPIDOS') {
      return this.recetas().filter(r => (r.tiempoTotalMin ?? 999) <= 20);
    }
    return this.recetas();
  }
}
