import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonButton, IonRouterLink } from '@ionic/angular';
import { RECETAS } from '../../datos/recetas';
import { Receta } from '../../modelos/receta';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-receta-detalle',
  templateUrl: './receta-detalle.page.html',
  styleUrls: ['./receta-detalle.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonButton, RouterLink, IonRouterLink, EstadoVacioComponent],
})
export class RecetaDetallePage {
  id = input<string>();                          // recibe el ":id" de la dirección
  raciones = 2;

  get receta(): Receta | undefined {
    return RECETAS.find(r => r.id === Number(this.id()));
  }

  menos() {
    if (this.raciones > 1) this.raciones--;
  }

  mas() {
    this.raciones++;
  }

  cambiarFavorita(r: Receta) {
    r.favorita = !r.favorita;
  }
}
