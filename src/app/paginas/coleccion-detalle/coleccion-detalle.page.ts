import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon } from '@ionic/angular';
import { COLECCIONES } from '../../datos/usuario';
import { RECETAS } from '../../datos/recetas';
import { Coleccion } from '../../modelos/historial';
import { Receta } from '../../modelos/receta';
import { ChipDificultadComponent } from '../../componentes/chip-dificultad/chip-dificultad.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-coleccion-detalle',
  templateUrl: './coleccion-detalle.page.html',
  styleUrls: ['./coleccion-detalle.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, RouterLink, ChipDificultadComponent, EstadoVacioComponent],
})
export class ColeccionDetallePage {
  id = input<string>();
  quitadas: number[] = [];                    // recetas que el usuario ha quitado con la ✕

  get coleccion(): Coleccion | undefined {
    return COLECCIONES.find(c => c.id === Number(this.id()));
  }

  get recetas(): Receta[] {
    const ids = this.coleccion?.recetas ?? [];
    return RECETAS.filter(r => ids.includes(r.id) && !this.quitadas.includes(r.id));
  }

  quitar(r: Receta) {
    this.quitadas = [...this.quitadas, r.id];
  }
}
