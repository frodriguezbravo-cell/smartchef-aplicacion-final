import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { USUARIO } from '../../datos/usuario';
import { RECETAS } from '../../datos/recetas';
import { AvisoComponent } from '../../componentes/aviso/aviso.component';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, RouterLink, AvisoComponent, TarjetaRecetaComponent],
})
export class InicioPage {
  usuario = USUARIO;
  sugerida = RECETAS.find(r => r.id === 3)!;   // la ! indica que sabemos que existe
}
