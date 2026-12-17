import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon, IonButton, IonSpinner } from '@ionic/angular';
import { DespensaService } from '../../servicios/despensa.service';
import { LineaDespensa } from '../../modelos/despensa';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-despensa',
  templateUrl: './despensa.page.html',
  styleUrls: ['./despensa.page.scss'],
  imports: [IonContent, IonIcon, IonButton, IonSpinner, RouterLink, EstadoVacioComponent],
})
export class DespensaPage {
  private despensaService = inject(DespensaService);

  ingredientes = signal<LineaDespensa[]>([]);
  cargando = signal(true);
  error = signal('');

  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');
    this.despensaService.listar().subscribe({
      next: lista => {
        this.ingredientes.set(lista);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se ha podido cargar tu despensa');
        this.cargando.set(false);
      },
    });
  }

  vence(i: LineaDespensa): string {
    const dias = i.diasParaCaducar;
    if (dias === null) return 'Sin caducidad';
    if (dias < 0) return 'Caducado';
    if (dias === 0) return 'Vence hoy';
    if (dias === 1) return 'Vence mañana';
    return `Vence en ${dias} días`;
  }

  esUrgente(i: LineaDespensa): boolean {
    return i.estado === 'CADUCADO' || i.estado === 'POR_CADUCAR';
  }
}
