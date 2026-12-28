import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonButton, IonIcon, IonInput, IonInputPasswordToggle, IonNote, IonRouterLink,
} from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { LoginRequest } from '../../modelos/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonContent, IonButton, IonIcon, IonInput, IonInputPasswordToggle, IonNote,
            FormsModule, RouterLink, IonRouterLink],
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  datos: LoginRequest = { email: '', password: '' };
  error = signal('');
  entrando = signal(false);

  entrar() {
    this.entrando.set(true);
    this.error.set('');
    this.authService.login(this.datos).subscribe({
      next: respuesta => {
        this.authService.guardarToken(respuesta.token);
        this.authService.guardarUsuario(respuesta.usuario);
        this.entrando.set(false);
        this.router.navigateByUrl('/app/inicio', { replaceUrl: true });
      },
      error: () => {
        this.entrando.set(false);
        this.error.set('Email o contraseña incorrectos');
      },
    });
  }
}
