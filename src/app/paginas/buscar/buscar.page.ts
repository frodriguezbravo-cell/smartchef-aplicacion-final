import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonSearchbar, IonChip, IonIcon, IonButton, IonNote } from '@ionic/angular';
import { IngredienteService } from '../../servicios/ingrediente.service';
import { IngredienteDato } from '../../modelos/ingrediente';

@Component({
  selector: 'app-buscar',
  templateUrl: './buscar.page.html',
  styleUrls: ['./buscar.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonSearchbar, IonChip, IonIcon, IonButton, IonNote],
})
export class BuscarPage implements OnInit {
  private ingredienteService = inject(IngredienteService);

  busqueda = '';
  seleccionados = signal<IngredienteDato[]>([]);
  sugerencias = signal<IngredienteDato[]>([]);
  error = signal('');

  ngOnInit() {
    this.cargarSugerencias();
  }

  cargarSugerencias() {
    this.error.set('');
    this.ingredienteService.buscar(this.busqueda, 0).subscribe({
      next: p => this.sugerencias.set(p.contenido),
      error: () => this.error.set('No se han podido cargar los ingredientes'),
    });
  }

  sugerenciasVisibles(): IngredienteDato[] {
    const elegidos = this.seleccionados().map(s => s.id);
    return this.sugerencias().filter(s => !elegidos.includes(s.id));
  }

  anadir(s: IngredienteDato) {
    this.seleccionados.update(lista => [...lista, s]);
  }

  quitar(s: IngredienteDato) {
    this.seleccionados.update(lista => lista.filter(x => x.id !== s.id));
  }

  ids(): string {
    return this.seleccionados().map(s => s.id).join(',');
  }
}
