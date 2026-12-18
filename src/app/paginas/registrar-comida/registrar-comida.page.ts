import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonInput, IonButton, IonSelect, IonSelectOption,
         IonSegment, IonSegmentButton, IonLabel, IonToggle, IonNote, IonFooter, ToastController } from '@ionic/angular';
import { RecetaService } from '../../servicios/receta.service';
import { RegistroService } from '../../servicios/registro.service';
import { RecetaTarjeta } from '../../modelos/receta';
import { MomentoComida, RegistroRequest } from '../../modelos/registro';

@Component({
  selector: 'app-registrar-comida',
  templateUrl: './registrar-comida.page.html',
  styleUrls: ['./registrar-comida.page.scss'],
  imports: [FormsModule, IonContent, IonBackButton, IonIcon, IonInput, IonButton, IonSelect, IonSelectOption,
            IonSegment, IonSegmentButton, IonLabel, IonToggle, IonNote, IonFooter],
})
export class RegistrarComidaPage implements OnInit {
  private recetaService = inject(RecetaService);
  private registroService = inject(RegistroService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  origen = 'RECETA';
  momento: MomentoComida = 'COMIDA';
  idReceta: number | null = null;
  descripcion = '';
  raciones = 1;
  calorias: number | null = null;
  descontar = false;

  recetas = signal<RecetaTarjeta[]>([]);
  error = signal('');
  guardando = signal(false);

  hoy = new Date();

  ngOnInit() {
    this.recetaService.buscar('', '', 0).subscribe({
      next: p => this.recetas.set(p.contenido),
      error: () => this.error.set('No se han podido cargar las recetas'),
    });
  }

  menos() {
    if (this.raciones > 1) this.raciones--;
  }

  mas() {
    this.raciones++;
  }

  fechaTexto(): string {
    return this.hoy.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  }

  registrar() {
    const mes = String(this.hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(this.hoy.getDate()).padStart(2, '0');
    const esReceta = this.origen === 'RECETA';

    const datos: RegistroRequest = {
      fecha: `${this.hoy.getFullYear()}-${mes}-${dia}`,
      momento: this.momento,
      idReceta: esReceta ? this.idReceta : null,
      descripcion: esReceta ? '' : this.descripcion,
      raciones: this.raciones,
      calorias: esReceta ? null : this.calorias,
      descontarDespensa: esReceta && this.descontar,
    };

    this.guardando.set(true);
    this.error.set('');
    this.registroService.crear(datos).subscribe({
      next: () => {
        this.guardando.set(false);
        this.avisar('Comida registrada');
        this.router.navigateByUrl('/app/historial');
      },
      error: err => {
        this.guardando.set(false);
        this.error.set(err.error?.detail ?? 'No se ha podido registrar la comida');
      },
    });
  }

  puedeRegistrar(): boolean {
    if (this.origen === 'RECETA') return this.idReceta !== null;
    return this.descripcion.trim() !== '';
  }

  private async avisar(mensaje: string) {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2000, color: 'success' });
    await toast.present();
  }
}
