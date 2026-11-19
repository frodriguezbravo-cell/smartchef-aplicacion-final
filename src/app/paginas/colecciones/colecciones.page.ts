import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon, IonItem, IonLabel, IonThumbnail } from '@ionic/angular';
import { COLECCIONES } from '../../datos/usuario';

@Component({
  selector: 'app-colecciones',
  templateUrl: './colecciones.page.html',
  styleUrls: ['./colecciones.page.scss'],
  imports: [IonContent, IonIcon, IonItem, IonLabel, IonThumbnail, RouterLink],
})
export class ColeccionesPage {
  colecciones = COLECCIONES;
}
