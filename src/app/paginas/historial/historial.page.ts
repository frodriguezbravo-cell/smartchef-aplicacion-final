import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonButton, IonSpinner } from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { RegistroService } from '../../servicios/registro.service';
import { DiaSemana, MomentoComida, Semana } from '../../modelos/registro';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  imports: [IonContent, IonBackButton, IonIcon, IonButton, IonSpinner, RouterLink, EstadoVacioComponent],
})
export class HistorialPage {
  private registroService = inject(RegistroService);

  nombre = inject(AuthService).nombreCorto();

  semana = signal<Semana | null>(null);
  cargando = signal(true);
  error = signal('');
  fecha = this.hoy();
  diaElegido = this.hoy();

  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');
    this.registroService.semana(this.fecha).subscribe({
      next: s => {
        this.semana.set(s);
        if (!s.dias.some(d => d.fecha === this.diaElegido)) {
          this.diaElegido = s.desde;
        }
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se ha podido cargar el historial');
        this.cargando.set(false);
      },
    });
  }

  cambiarSemana(dias: number) {
    const d = new Date(this.fecha + 'T00:00');
    d.setDate(d.getDate() + dias);
    this.fecha = this.formatear(d);
    this.cargar();
  }

  dia(): DiaSemana | undefined {
    return this.semana()?.dias.find(d => d.fecha === this.diaElegido);
  }

  letra(fecha: string): string {
    return ['D', 'L', 'M', 'X', 'J', 'V', 'S'][new Date(fecha + 'T00:00').getDay()];
  }

  numero(fecha: string): number {
    return Number(fecha.substring(8, 10));
  }

  emoji(momento: MomentoComida): string {
    if (momento === 'DESAYUNO') return '☕';
    if (momento === 'COMIDA') return '🍽️';
    return '🌙';
  }

  private hoy(): string {
    return this.formatear(new Date());
  }

  private formatear(d: Date): string {
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mes}-${dia}`;
  }
}
