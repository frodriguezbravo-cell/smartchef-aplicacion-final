import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

@Component({
  selector: 'app-aviso',
  templateUrl: './aviso.component.html',
  styleUrls: ['./aviso.component.scss'],
  imports: [IonIcon],
})
export class AvisoComponent {
  titulo = input('');
  texto = input.required<string>();
  tipo = input<'peligro' | 'exito'>('peligro');
  icono = input('warning-outline');
}
