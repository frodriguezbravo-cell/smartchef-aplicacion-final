import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonChip, IonBackButton, IonIcon } from '@ionic/angular';
import { RECETAS } from '../../datos/recetas';
import { Receta } from '../../modelos/receta';
import { TarjetaMiniComponent } from '../../componentes/tarjeta-mini/tarjeta-mini.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss'],
  imports: [IonContent, IonChip, IonBackButton, IonIcon, RouterLink, TarjetaMiniComponent, EstadoVacioComponent],
})
export class FavoritosPage {
  recetas = RECETAS.filter(r => [4, 5, 6, 7].includes(r.id));
  filtro = 'TODOS';

  get recetasVisibles(): Receta[] {
    if (this.filtro === 'RAPIDOS') {
      return this.recetas.filter(r => r.minutos <= 15);
    }
    return this.recetas;
  }
}
