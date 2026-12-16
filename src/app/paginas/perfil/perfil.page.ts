import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonButton, IonIcon } from '@ionic/angular';
import { USUARIO } from '../../datos/usuario';
import { AuthService } from '../../servicios/auth.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonContent, IonBackButton, IonButton, IonIcon, RouterLink],
})
export class PerfilPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  usuario = USUARIO;

  /** Borra el token y vuelve al login */
  salir() {
    this.authService.cerrarSesion();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
