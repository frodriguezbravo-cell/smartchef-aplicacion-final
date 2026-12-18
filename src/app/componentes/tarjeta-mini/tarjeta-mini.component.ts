import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonCard, IonIcon } from '@ionic/angular';
import { RecetaTarjeta } from '../../modelos/receta';

@Component({
  selector: 'app-tarjeta-mini',
  templateUrl: './tarjeta-mini.component.html',
  styleUrls: ['./tarjeta-mini.component.scss'],
  imports: [IonCard, IonIcon, RouterLink],
})
export class TarjetaMiniComponent {
  receta = input.required<RecetaTarjeta>();
  ruta = input('/app/buscar/receta');
}
