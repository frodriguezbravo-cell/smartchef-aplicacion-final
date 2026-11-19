import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonInput, IonButton, IonCheckbox, IonRouterLink } from '@ionic/angular';
import { CATEGORIAS, LISTA_COMPRA } from '../../datos/despensa';
import { ItemCompra } from '../../modelos/despensa';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-lista-compra',
  templateUrl: './lista-compra.page.html',
  styleUrls: ['./lista-compra.page.scss'],
  imports: [FormsModule, RouterLink, IonRouterLink, IonContent, IonBackButton, IonIcon, IonInput,
            IonButton, IonCheckbox, EstadoVacioComponent],
})
export class ListaCompraPage {
  categorias = CATEGORIAS;
  items = LISTA_COMPRA;
  nuevo = '';                                      // lo que se escribe en "Añadir ingrediente"

  itemsDe(categoria: string): ItemCompra[] {
    return this.items.filter(i => i.categoria === categoria);
  }

  anadir() {
    if (this.nuevo.trim() === '') return;
    this.items = [...this.items, { id: Date.now(), nombre: this.nuevo, categoria: 'Otros', cantidad: 1, comprado: false }];
    this.nuevo = '';
  }

  menos(i: ItemCompra) {
    if (i.cantidad > 1) i.cantidad--;
  }

  mas(i: ItemCompra) {
    i.cantidad++;
  }
}
