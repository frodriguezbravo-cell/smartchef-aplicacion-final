import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon, IonButton } from '@ionic/angular';
import { DESPENSA } from '../../datos/despensa';
import { IngredienteDespensa } from '../../modelos/despensa';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-despensa',
  templateUrl: './despensa.page.html',
  styleUrls: ['./despensa.page.scss'],
  imports: [IonContent, IonIcon, IonButton, RouterLink, EstadoVacioComponent],
})
export class DespensaPage {
  ingredientes = DESPENSA;

  borrar(i: IngredienteDespensa) {
    this.ingredientes = this.ingredientes.filter(x => x.id !== i.id);
  }

  // Los que caducan pronto salen en rojo
  esUrgente(i: IngredienteDespensa): boolean {
    return i.vence.includes('mañana') || i.vence.includes('días');
  }
}
