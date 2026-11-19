import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonSearchbar, IonChip, IonIcon, IonButton } from '@ionic/angular';
import { SUGERENCIAS } from '../../datos/despensa';

@Component({
  selector: 'app-buscar',
  templateUrl: './buscar.page.html',
  styleUrls: ['./buscar.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonSearchbar, IonChip, IonIcon, IonButton],
})
export class BuscarPage {
  busqueda = '';
  seleccionados = ['Pollo', 'Tomate'];
  sugerencias = SUGERENCIAS;

  // Las sugerencias que no están elegidas y coinciden con lo que se escribe
  get sugerenciasVisibles(): string[] {
    const texto = this.busqueda.toLowerCase();
    return this.sugerencias.filter(s =>
      !this.seleccionados.includes(s) && s.toLowerCase().includes(texto)
    );
  }

  anadir(s: string) {
    this.seleccionados = [...this.seleccionados, s];
    this.busqueda = '';
  }

  quitar(s: string) {
    this.seleccionados = this.seleccionados.filter(x => x !== s);
  }
}
