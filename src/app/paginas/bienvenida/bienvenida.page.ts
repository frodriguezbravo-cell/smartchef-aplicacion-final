import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonRouterLink } from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';

@Component({
  selector: 'app-bienvenida',
  templateUrl: './bienvenida.page.html',
  styleUrls: ['./bienvenida.page.scss'],
  imports: [IonContent, IonButton, IonIcon, RouterLink, IonRouterLink],
})
export class BienvenidaPage {
  constructor() {
    // Si ya hay sesión (token guardado), no hace falta pasar por la bienvenida
    if (inject(AuthService).logueado()) {
      inject(Router).navigateByUrl('/app/inicio', { replaceUrl: true });
    }
  }
}
