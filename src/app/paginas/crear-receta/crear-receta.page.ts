import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonInput, IonTextarea, IonButton, IonChip,
         IonRouterLink, IonFooter } from '@ionic/angular';
import { IngredienteReceta } from '../../modelos/receta';
import { ChipDificultadComponent } from '../../componentes/chip-dificultad/chip-dificultad.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-crear-receta',
  templateUrl: './crear-receta.page.html',
  styleUrls: ['./crear-receta.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonInput, IonTextarea, IonButton, IonChip, IonFooter,
            RouterLink, IonRouterLink, ChipDificultadComponent, EstadoVacioComponent],
})
export class CrearRecetaPage {
  ingredientes: IngredienteReceta[] = [
    { nombre: 'Tallarines', cantidad: '200 g', enDespensa: true },
    { nombre: 'Albahaca Fresca', cantidad: '50 g', enDespensa: true },
  ];

  pasos = [
    'Hervir agua en una olla grande con sal y cocer los tallarines.',
    'Procesar albahaca, ajo, piñones y queso con aceite hasta obtener el pesto.',
  ];

  preferencias = ['🌱 Vegano', '🌾 Sin Gluten', '🥛 Sin Lactosa'];
  elegidas: string[] = [];

  quitarIngrediente(i: IngredienteReceta) {
    this.ingredientes = this.ingredientes.filter(x => x !== i);
  }

  anadirIngrediente() {
    this.ingredientes = [...this.ingredientes, { nombre: 'Nuevo ingrediente', cantidad: '1 ud', enDespensa: false }];
  }

  quitarPaso(indice: number) {
    this.pasos = this.pasos.filter((_, i) => i !== indice);
  }

  anadirPaso() {
    this.pasos = [...this.pasos, 'Describe el paso...'];
  }

  cambiarPreferencia(p: string) {
    if (this.elegidas.includes(p)) {
      this.elegidas = this.elegidas.filter(e => e !== p);
    } else {
      this.elegidas = [...this.elegidas, p];
    }
  }
}
