import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonInput, IonButton, IonSelect, IonSelectOption,
         IonDatetime, IonDatetimeButton, IonModal, IonRouterLink, IonFooter } from '@ionic/angular';
import { CATEGORIAS, DESPENSA } from '../../datos/despensa';
import { IngredienteDespensa } from '../../modelos/despensa';
import { AvisoComponent } from '../../componentes/aviso/aviso.component';

@Component({
  selector: 'app-ingrediente',
  templateUrl: './ingrediente.page.html',
  styleUrls: ['./ingrediente.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonInput, IonButton, IonSelect, IonSelectOption,
            IonDatetime, IonDatetimeButton, IonModal, IonFooter, RouterLink, IonRouterLink, AvisoComponent],
})
export class IngredientePage {
  id = input<string>();                         // un número o la palabra "nuevo"
  categorias = CATEGORIAS;

  get ingrediente(): IngredienteDespensa | undefined {
    return DESPENSA.find(i => i.id === Number(this.id()));
  }
}
