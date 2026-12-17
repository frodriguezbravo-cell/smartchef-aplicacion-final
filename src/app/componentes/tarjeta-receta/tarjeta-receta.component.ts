import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonCard, IonIcon } from '@ionic/angular';
import { RecetaTarjeta } from '../../modelos/receta';
import { ChipDificultadComponent } from '../chip-dificultad/chip-dificultad.component';

@Component({
  selector: 'app-tarjeta-receta',
  templateUrl: './tarjeta-receta.component.html',
  styleUrls: ['./tarjeta-receta.component.scss'],
  imports: [IonCard, IonIcon, RouterLink, ChipDificultadComponent],
})
export class TarjetaRecetaComponent {
  receta = input.required<RecetaTarjeta>();
  ruta = input('/app/buscar/receta');
  etiqueta = input('');
  completa = input(true);
}
