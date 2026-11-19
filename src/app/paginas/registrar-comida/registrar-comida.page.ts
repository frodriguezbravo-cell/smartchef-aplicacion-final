import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonInput, IonTextarea, IonButton, IonSelect, IonSelectOption,
         IonSegment, IonSegmentButton, IonLabel, IonRouterLink, IonFooter } from '@ionic/angular';
import { RECETAS } from '../../datos/recetas';

@Component({
  selector: 'app-registrar-comida',
  templateUrl: './registrar-comida.page.html',
  styleUrls: ['./registrar-comida.page.scss'],
  imports: [FormsModule, RouterLink, IonRouterLink, IonContent, IonBackButton, IonIcon, IonInput, IonTextarea,
            IonButton, IonSelect, IonSelectOption, IonSegment, IonSegmentButton, IonLabel, IonFooter],
})
export class RegistrarComidaPage {
  origen = 'RECETA';                              // RECETA | MANUAL
  momento = 'Almuerzo';
  receta = RECETAS[0];
  raciones = 2;

  get calorias(): number {
    return this.receta.calorias * this.raciones;
  }

  menos() {
    if (this.raciones > 1) this.raciones--;
  }

  mas() {
    this.raciones++;
  }
}
