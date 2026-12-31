import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonSearchbar, IonChip, IonButton, IonSpinner, IonNote } from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { RecetaService } from '../../servicios/receta.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { RecetaTarjeta } from '../../modelos/receta';
import { AvisoComponent } from '../../componentes/aviso/aviso.component';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, IonSearchbar, IonChip, IonButton, IonSpinner, IonNote, FormsModule, RouterLink,
            AvisoComponent, TarjetaRecetaComponent, EstadoVacioComponent],
})
export class InicioPage implements OnInit {
  private recetaService = inject(RecetaService);
  notificacionService = inject(NotificacionService);

  nombre = inject(AuthService).nombreCorto();

  recetas = signal<RecetaTarjeta[]>([]);
  cargando = signal(false);
  error = signal('');
  hayMas = signal(false);

  texto = '';
  dificultad = '';
  pagina = 0;
  dificultades = [
    { codigo: '', nombre: 'Todas' },
    { codigo: 'FACIL', nombre: 'Fácil' },
    { codigo: 'MEDIA', nombre: 'Media' },
    { codigo: 'DIFICIL', nombre: 'Difícil' },
  ];

  ngOnInit() {
    this.cargar(true);
  }

  ionViewWillEnter() {
    this.notificacionService.contarNoLeidas();
  }

  cargar(reiniciar: boolean) {
    if (reiniciar) {
      this.pagina = 0;
      this.recetas.set([]);
    }
    this.cargando.set(true);
    this.error.set('');
    this.recetaService.buscar(this.texto, this.dificultad, this.pagina).subscribe({
      next: p => {
        this.recetas.update(lista => [...lista, ...p.contenido]);
        this.hayMas.set(p.contenido.length === 20);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar las recetas');
        this.cargando.set(false);
      },
    });
  }

  elegirDificultad(codigo: string) {
    this.dificultad = codigo;
    this.cargar(true);
  }

  cargarMas() {
    this.pagina++;
    this.cargar(false);
  }
}
