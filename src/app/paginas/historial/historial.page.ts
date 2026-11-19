import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonButton } from '@ionic/angular';
import { COMIDAS_HOY, USUARIO } from '../../datos/usuario';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonButton, RouterLink, EstadoVacioComponent],
})
export class HistorialPage {
  usuario = USUARIO;
  comidas = COMIDAS_HOY;
  dias = [
    { letra: 'L', numero: 12 }, { letra: 'M', numero: 13 }, { letra: 'M', numero: 14 },
    { letra: 'J', numero: 15 }, { letra: 'V', numero: 16 }, { letra: 'S', numero: 17 },
    { letra: 'D', numero: 18 },
  ];
  diaElegido = 14;
}
