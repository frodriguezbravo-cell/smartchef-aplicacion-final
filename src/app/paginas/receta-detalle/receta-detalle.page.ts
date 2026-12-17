import { Component, inject, input, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonButton, IonRouterLink, IonSpinner } from '@ionic/angular';
import { RecetaService } from '../../servicios/receta.service';
import { RecetaDetalle } from '../../modelos/receta';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-receta-detalle',
  templateUrl: './receta-detalle.page.html',
  styleUrls: ['./receta-detalle.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonButton, IonSpinner, RouterLink, IonRouterLink,
            DecimalPipe, EstadoVacioComponent],
})
export class RecetaDetallePage implements OnInit {
  private recetaService = inject(RecetaService);

  id = input<string>();

  receta = signal<RecetaDetalle | null>(null);
  cargando = signal(true);
  error = signal('');
  raciones = 2;

  ngOnInit() {
    this.recetaService.obtener(Number(this.id())).subscribe({
      next: r => {
        this.receta.set(r);
        this.raciones = r.raciones;
        this.cargando.set(false);
      },
      error: err => {
        this.error.set(err.status === 404 ? 'Receta no encontrada' : 'No se ha podido cargar la receta');
        this.cargando.set(false);
      },
    });
  }

  foto(r: RecetaDetalle): string {
    const portada = r.fotos.find(f => f.portada) ?? r.fotos[0];
    return portada?.url ?? r.imagenUrl ?? 'assets/fotos/pollo-rustico-detalle.jpg';
  }

  menos() {
    if (this.raciones > 1) this.raciones--;
  }

  mas() {
    this.raciones++;
  }
}
