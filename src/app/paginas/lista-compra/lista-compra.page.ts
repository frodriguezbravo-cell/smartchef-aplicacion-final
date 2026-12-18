import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonButton, IonCheckbox, IonSpinner, ToastController } from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { ListaCompraService } from '../../servicios/lista-compra.service';
import { LineaCompra, ListaDetalle } from '../../modelos/despensa';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-lista-compra',
  templateUrl: './lista-compra.page.html',
  styleUrls: ['./lista-compra.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonButton, IonCheckbox, IonSpinner, EstadoVacioComponent],
})
export class ListaCompraPage {
  private authService = inject(AuthService);
  private listaService = inject(ListaCompraService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  lista = signal<ListaDetalle | null>(null);
  cargando = signal(true);
  error = signal('');

  private idUsuario = this.authService.idUsuario() ?? 0;

  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');
    this.listaService.listar(this.idUsuario).subscribe({
      next: listas => {
        const abiertas = listas.filter(l => !l.completada).sort((a, b) => b.id - a.id);
        if (abiertas.length === 0) {
          this.lista.set(null);
          this.cargando.set(false);
          return;
        }
        this.listaService.obtener(this.idUsuario, abiertas[0].id).subscribe({
          next: detalle => {
            this.lista.set(detalle);
            this.cargando.set(false);
          },
          error: () => this.fallo(),
        });
      },
      error: () => this.fallo(),
    });
  }

  marcar(l: LineaCompra, comprado: boolean) {
    const lista = this.lista();
    if (!lista) return;
    this.listaService.marcarComprado(this.idUsuario, lista.id, l.id, comprado).subscribe({
      next: actualizada => {
        this.lista.set({ ...lista, lineas: lista.lineas.map(x => x.id === actualizada.id ? actualizada : x) });
      },
      error: () => this.avisar('No se ha podido marcar', 'danger'),
    });
  }

  hayComprados(): boolean {
    return this.lista()?.lineas.some(l => l.comprado) ?? false;
  }

  cerrar() {
    const lista = this.lista();
    if (!lista) return;
    this.listaService.cerrar(lista.id).subscribe({
      next: () => {
        this.avisar('Comprados guardados en la despensa', 'success');
        this.router.navigateByUrl('/app/despensa');
      },
      error: err => this.avisar(err.error?.detail ?? 'No se ha podido cerrar la lista', 'danger'),
    });
  }

  private fallo() {
    this.error.set('No se ha podido cargar la lista de la compra');
    this.cargando.set(false);
  }

  private async avisar(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2000, color });
    await toast.present();
  }
}
