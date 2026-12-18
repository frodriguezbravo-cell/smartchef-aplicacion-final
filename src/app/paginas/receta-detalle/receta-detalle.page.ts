import { Component, inject, input, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonButton, IonRouterLink, IonSpinner,
         AlertController, ToastController } from '@ionic/angular';
import { RecetaService } from '../../servicios/receta.service';
import { AuthService } from '../../servicios/auth.service';
import { ListaCompraService } from '../../servicios/lista-compra.service';
import { ColeccionService } from '../../servicios/coleccion.service';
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
  private router = inject(Router);
  private listaService = inject(ListaCompraService);
  private coleccionService = inject(ColeccionService);
  private alertCtrl = inject(AlertController);
  private toastCtrl = inject(ToastController);
  authService = inject(AuthService);

  id = input<string>();

  receta = signal<RecetaDetalle | null>(null);
  cargando = signal(true);
  error = signal('');
  raciones = 2;
  favorita = signal(false);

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

  puedeGestionar(): boolean {
    return this.authService.tieneRol('CHEF') || this.authService.tieneRol('ADMIN');
  }

  async retirar(r: RecetaDetalle) {
    const alerta = await this.alertCtrl.create({
      header: 'Retirar receta',
      message: `¿Seguro que quieres retirar «${r.titulo}»? Dejará de salir en el catálogo.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Retirar', role: 'destructive', handler: () => this.confirmarRetirada(r.id) },
      ],
    });
    await alerta.present();
  }

  private confirmarRetirada(id: number) {
    this.recetaService.retirar(id).subscribe({
      next: () => {
        this.avisar('Receta retirada', 'success');
        this.router.navigateByUrl('/app/inicio', { replaceUrl: true });
      },
      error: err => this.avisar(err.error?.detail ?? 'No se ha podido retirar la receta', 'danger'),
    });
  }

  guardarFavorita(r: RecetaDetalle) {
    this.coleccionService.guardarReceta('Favoritas', r.id).subscribe({
      next: () => {
        this.favorita.set(true);
        this.avisar('Guardada en Favoritas', 'success');
      },
      error: err => this.avisar(err.error?.detail ?? 'No se ha podido guardar', 'danger'),
    });
  }

  anadirFaltantes(r: RecetaDetalle) {
    this.listaService.desdeReceta({ idReceta: r.id, raciones: this.raciones }).subscribe({
      next: () => {
        this.avisar('Faltantes añadidos a tu lista', 'success');
        this.router.navigateByUrl('/app/despensa/lista-compra');
      },
      error: err => this.avisar(err.error?.detail ?? 'No se ha podido crear la lista', 'danger'),
    });
  }

  private async avisar(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2500, color });
    await toast.present();
  }

  menos() {
    if (this.raciones > 1) this.raciones--;
  }

  mas() {
    this.raciones++;
  }
}
