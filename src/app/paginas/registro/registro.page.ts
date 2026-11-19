import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonInput, IonChip, IonRouterLink } from '@ionic/angular';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  imports: [IonContent, IonButton, IonIcon, IonInput, IonChip, RouterLink, IonRouterLink],
})
export class RegistroPage {
  preferencias = ['Sin Gluten', 'Vegetariano', 'Económico'];
  elegidas = ['Sin Gluten'];

  cambiar(p: string) {
    if (this.elegidas.includes(p)) {
      this.elegidas = this.elegidas.filter(e => e !== p);   // la quitamos
    } else {
      this.elegidas = [...this.elegidas, p];                 // la añadimos
    }
  }
}
