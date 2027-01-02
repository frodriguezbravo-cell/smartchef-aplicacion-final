import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonSpinner, IonNote } from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { InformeService } from '../../servicios/informe.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { InformePopulares } from '../../modelos/informe';
import { AvisoComponent } from '../../componentes/aviso/aviso.component';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.page.html',
  styleUrls: ['./ajustes.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonSpinner, IonNote, RouterLink, AvisoComponent],
})
export class AjustesPage implements OnInit {
  private authService = inject(AuthService);
  private informeService = inject(InformeService);
  notificacionService = inject(NotificacionService);

  nombre = this.authService.nombreCorto();
  informe = signal<InformePopulares | null>(null);
  cargando = signal(false);
  error = signal('');
  medallas = ['🥇', '🥈', '🥉'];

  puedeVerInformes(): boolean {
    return this.authService.tieneRol('CHEF') || this.authService.tieneRol('ADMIN');
  }

  ngOnInit() {
    this.notificacionService.contarNoLeidas();
    if (!this.puedeVerInformes()) return;
    this.cargando.set(true);
    this.informeService.recetasPopulares(3).subscribe({
      next: i => {
        this.informe.set(i);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se ha podido cargar el informe');
        this.cargando.set(false);
      },
    });
  }
}
