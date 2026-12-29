import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonButton, IonIcon, IonToggle, IonNote, ToastController } from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { UsuarioService } from '../../servicios/usuario.service';
import { PreferenciasUsuario } from '../../modelos/usuario';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonContent, IonBackButton, IonButton, IonIcon, IonToggle, IonNote, RouterLink],
})
export class PerfilPage implements OnInit {
  private authService = inject(AuthService);
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  usuario = this.authService.usuario();
  preferencias = signal<PreferenciasUsuario | null>(null);
  error = signal('');

  private idUsuario = this.authService.idUsuario() ?? 0;

  ngOnInit() {
    this.usuarioService.preferencias(this.idUsuario).subscribe({
      next: p => this.preferencias.set(p),
      error: () => this.error.set('No se han podido cargar tus preferencias'),
    });
  }

  cambiar(rapida: boolean, economica: boolean) {
    this.usuarioService.actualizarPreferencias(this.idUsuario, { rapida, economica }).subscribe({
      next: p => {
        this.preferencias.set(p);
        this.avisar('Preferencias guardadas');
      },
      error: () => this.error.set('No se han podido guardar tus preferencias'),
    });
  }

  salir() {
    this.authService.cerrarSesion();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  private async avisar(mensaje: string) {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 1500, color: 'success' });
    await toast.present();
  }
}
