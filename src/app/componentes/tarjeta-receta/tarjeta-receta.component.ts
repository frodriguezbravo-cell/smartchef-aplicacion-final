import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonCard, IonIcon } from '@ionic/angular';
import { Receta } from '../../modelos/receta';
import { ChipDificultadComponent } from '../chip-dificultad/chip-dificultad.component';

@Component({
  selector: 'app-tarjeta-receta',
  templateUrl: './tarjeta-receta.component.html',
  styleUrls: ['./tarjeta-receta.component.scss'],
  imports: [IonCard, IonIcon, RouterLink, ChipDificultadComponent],
})
export class TarjetaRecetaComponent {
  receta = input.required<Receta>();
  ruta = input('/app/buscar/receta');      // dónde se abre la ficha (depende de la pestaña)
  conCorazon = input(false);               // en Inicio sale el corazón en lugar del precio
}
