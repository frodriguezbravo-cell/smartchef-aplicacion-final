import { Component } from '@angular/core';
import { IonContent, IonChip, IonBackButton, IonButton } from '@ionic/angular';
import { RECETAS } from '../../datos/recetas';
import { Receta } from '../../modelos/receta';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-resultados',
  templateUrl: './resultados.page.html',
  styleUrls: ['./resultados.page.scss'],
  imports: [IonContent, IonChip, IonBackButton, IonButton, TarjetaRecetaComponent, EstadoVacioComponent],
})
export class ResultadosPage {
  recetas = RECETAS.filter(r => r.id === 1 || r.id === 2);
  filtros = ['Con Pollo', 'Con Tomate', 'Fácil'];
  soloFaciles = false;

  // De momento solo funciona el filtro "Fácil"; los otros vienen de la búsqueda
  cambiarFiltro(f: string) {
    if (f === 'Fácil') this.soloFaciles = !this.soloFaciles;
  }

  get recetasVisibles(): Receta[] {
    return this.recetas.filter(r => !this.soloFaciles || r.dificultad === 'FACIL' || r.dificultad === 'MUY_FACIL');
  }
}
