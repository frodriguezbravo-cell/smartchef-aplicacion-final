import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon } from '@ionic/angular';
import { USUARIO } from '../../datos/usuario';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, RouterLink],
})
export class PerfilPage {
  usuario = USUARIO;
}
