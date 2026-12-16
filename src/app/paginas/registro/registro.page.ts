import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonButton, IonIcon, IonInput, IonInputPasswordToggle, IonChip, IonNote, IonRouterLink,
  ToastController,
} from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { RegistroRequest } from '../../modelos/auth';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  imports: [IonContent, IonButton, IonIcon, IonInput, IonInputPasswordToggle, IonChip, IonNote,
            FormsModule, RouterLink, IonRouterLink],
})
export class RegistroPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  preferencias = ['Sin Gluten', 'Vegetariano', 'Económico'];
  elegidas = ['Sin Gluten'];

  // Receta 4: el formulario es un objeto con la forma de lo que pide la API
  datos: RegistroRequest = { nombre: '', username: '', email: '', password: '' };
  error = signal('');
  guardando = signal(false);

  cambiar(p: string) {
    if (this.elegidas.includes(p)) {
      this.elegidas = this.elegidas.filter(e => e !== p);   // la quitamos
    } else {
      this.elegidas = [...this.elegidas, p];                 // la añadimos
    }
  }

  registrarme() {
    this.guardando.set(true);
    this.error.set('');
    this.authService.registro(this.datos).subscribe({
      next: () => {
        this.guardando.set(false);
        this.avisar('Cuenta creada. Ya puedes iniciar sesión');
        this.router.navigateByUrl('/login', { replaceUrl: true });
      },
      error: err => {
        this.guardando.set(false);
        // el mensaje de nuestro ManejadorErrores: «Ya hay una cuenta con el email…»
        this.error.set(err.error?.detail ?? 'No se ha podido crear la cuenta');
      },
    });
  }

  private async avisar(mensaje: string) {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2000, color: 'success' });
    await toast.present();
  }
}
