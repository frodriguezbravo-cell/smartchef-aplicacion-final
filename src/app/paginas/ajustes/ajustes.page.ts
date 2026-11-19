import { Component } from '@angular/core';
import { IonContent, IonBackButton, IonChip } from '@ionic/angular';
import { USUARIO } from '../../datos/usuario';
import { AvisoComponent } from '../../componentes/aviso/aviso.component';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.page.html',
  styleUrls: ['./ajustes.page.scss'],
  imports: [IonContent, IonBackButton, IonChip, AvisoComponent],
})
export class AjustesPage {
  usuario = USUARIO;
  filtros = ['Sin Gluten', 'Vegetariano', 'Económico', 'Rápido (< 20 min)'];
  activos = ['Sin Gluten', 'Económico'];

  cambiar(f: string) {
    if (this.activos.includes(f)) {
      this.activos = this.activos.filter(a => a !== f);
    } else {
      this.activos = [...this.activos, f];
    }
  }
}
