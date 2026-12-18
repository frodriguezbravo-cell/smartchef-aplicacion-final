import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonInput, IonButton, IonSelect, IonSelectOption,
         IonSearchbar, IonDatetime, IonDatetimeButton, IonModal, IonFooter, IonNote,
         AlertController, ToastController } from '@ionic/angular';
import { DespensaService } from '../../servicios/despensa.service';
import { IngredienteService } from '../../servicios/ingrediente.service';
import { DespensaRequest } from '../../modelos/despensa';
import { IngredienteDato } from '../../modelos/ingrediente';
import { AvisoComponent } from '../../componentes/aviso/aviso.component';

@Component({
  selector: 'app-ingrediente',
  templateUrl: './ingrediente.page.html',
  styleUrls: ['./ingrediente.page.scss'],
  imports: [FormsModule, IonContent, IonBackButton, IonIcon, IonInput, IonButton, IonSelect, IonSelectOption,
            IonSearchbar, IonDatetime, IonDatetimeButton, IonModal, IonFooter, IonNote, AvisoComponent],
})
export class IngredientePage implements OnInit {
  private despensaService = inject(DespensaService);
  private ingredienteService = inject(IngredienteService);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private toastCtrl = inject(ToastController);

  id = input<string>();

  datos: DespensaRequest = { cantidad: 1, unidad: 'G', fechaCaducidad: null };
  idIngrediente: number | null = null;
  nombre = signal('');
  opciones = signal<IngredienteDato[]>([]);
  busqueda = '';
  error = signal('');
  guardando = signal(false);

  esNuevo(): boolean {
    return this.id() === 'nuevo';
  }

  ngOnInit() {
    if (this.esNuevo()) {
      this.buscarIngredientes();
      return;
    }
    this.idIngrediente = Number(this.id());
    this.despensaService.listar().subscribe({
      next: lista => {
        const linea = lista.find(l => l.idIngrediente === this.idIngrediente);
        if (linea) {
          this.nombre.set(linea.ingrediente);
          this.datos = { cantidad: linea.cantidad, unidad: linea.unidad, fechaCaducidad: linea.fechaCaducidad };
        }
      },
      error: () => this.error.set('No se ha podido cargar el ingrediente'),
    });
  }

  buscarIngredientes() {
    this.ingredienteService.buscar(this.busqueda, 0).subscribe({
      next: p => this.opciones.set(p.contenido),
      error: () => this.error.set('No se han podido cargar los ingredientes'),
    });
  }

  cambiarFecha(valor: string | string[] | null | undefined) {
    this.datos.fechaCaducidad = typeof valor === 'string' ? valor.substring(0, 10) : null;
  }

  guardar() {
    if (this.idIngrediente === null) {
      this.error.set('Elige un ingrediente de la lista');
      return;
    }
    this.guardando.set(true);
    this.error.set('');
    this.despensaService.guardar(this.idIngrediente, this.datos).subscribe({
      next: () => {
        this.guardando.set(false);
        this.avisar('Ingrediente guardado');
        this.router.navigateByUrl('/app/despensa');
      },
      error: err => {
        this.guardando.set(false);
        this.error.set(err.error?.detail ?? 'No se ha podido guardar');
      },
    });
  }

  async eliminar() {
    const alerta = await this.alertCtrl.create({
      header: 'Eliminar de la despensa',
      message: `¿Quitar ${this.nombre()} de tu despensa?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.quitar() },
      ],
    });
    await alerta.present();
  }

  private quitar() {
    this.despensaService.guardar(this.idIngrediente!, { ...this.datos, cantidad: 0 }).subscribe({
      next: () => {
        this.avisar('Ingrediente eliminado');
        this.router.navigateByUrl('/app/despensa');
      },
      error: err => this.error.set(err.error?.detail ?? 'No se ha podido eliminar'),
    });
  }

  private async avisar(mensaje: string) {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2000, color: 'success' });
    await toast.present();
  }
}
