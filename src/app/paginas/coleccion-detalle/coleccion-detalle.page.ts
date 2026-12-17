import { Component, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonSpinner } from '@ionic/angular';
import { ColeccionService } from '../../servicios/coleccion.service';
import { ColeccionDato } from '../../modelos/coleccion';
import { ChipDificultadComponent } from '../../componentes/chip-dificultad/chip-dificultad.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-coleccion-detalle',
  templateUrl: './coleccion-detalle.page.html',
  styleUrls: ['./coleccion-detalle.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonSpinner, RouterLink, ChipDificultadComponent,
            EstadoVacioComponent],
})
export class ColeccionDetallePage implements OnInit {
  private coleccionService = inject(ColeccionService);

  id = input<string>();

  coleccion = signal<ColeccionDato | null>(null);
  cargando = signal(true);
  error = signal('');

  ngOnInit() {
    this.coleccionService.listar().subscribe({
      next: lista => {
        this.coleccion.set(lista.find(c => c.id === Number(this.id())) ?? null);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se ha podido cargar la colección');
        this.cargando.set(false);
      },
    });
  }
}
