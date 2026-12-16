import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon, IonItem, IonLabel, IonThumbnail } from '@ionic/angular';
import { COLECCIONES } from '../../datos/usuario';
import { AuthService } from '../../servicios/auth.service';

@Component({
  selector: 'app-colecciones',
  templateUrl: './colecciones.page.html',
  styleUrls: ['./colecciones.page.scss'],
  imports: [IonContent, IonIcon, IonItem, IonLabel, IonThumbnail, RouterLink],
})
export class ColeccionesPage {
  authService = inject(AuthService);   // público para usarlo en la plantilla
  colecciones = COLECCIONES;
}
