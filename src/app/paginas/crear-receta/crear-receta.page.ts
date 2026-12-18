import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonBackButton, IonIcon, IonInput, IonTextarea, IonButton, IonSelect, IonSelectOption,
         IonSearchbar, IonNote, IonFooter, ToastController } from '@ionic/angular';
import { RecetaService } from '../../servicios/receta.service';
import { IngredienteService } from '../../servicios/ingrediente.service';
import { RecetaRequest } from '../../modelos/receta';
import { IngredienteDato } from '../../modelos/ingrediente';
import { ChipDificultadComponent } from '../../componentes/chip-dificultad/chip-dificultad.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

interface LineaFormulario {
  idIngrediente: number;
  nombre: string;
  cantidad: number;
  unidad: string;
}

@Component({
  selector: 'app-crear-receta',
  templateUrl: './crear-receta.page.html',
  styleUrls: ['./crear-receta.page.scss'],
  imports: [FormsModule, IonContent, IonBackButton, IonIcon, IonInput, IonTextarea, IonButton, IonSelect,
            IonSelectOption, IonSearchbar, IonNote, IonFooter, ChipDificultadComponent, EstadoVacioComponent],
})
export class CrearRecetaPage implements OnInit {
  private recetaService = inject(RecetaService);
  private ingredienteService = inject(IngredienteService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  id = input<string>();

  datos: RecetaRequest = {
    titulo: '', descripcion: '', tipoPlato: 'PRINCIPAL', tipoCocina: 'MEDITERRANEA', dificultad: 'FACIL',
    raciones: 2, tiempoPreparacionMin: 15, tiempoCoccionMin: 0, ingredientes: [], pasos: [],
  };
  lineas = signal<LineaFormulario[]>([]);
  pasos = signal<string[]>([]);

  busqueda = '';
  opciones = signal<IngredienteDato[]>([]);
  nuevoId: number | null = null;
  nuevaCantidad = 100;
  nuevaUnidad = 'G';
  nuevoPaso = '';

  error = signal('');
  guardando = signal(false);

  tiposPlato = [
    { codigo: 'DESAYUNO', nombre: 'Desayuno' }, { codigo: 'ENTRANTE', nombre: 'Entrante' },
    { codigo: 'ENSALADA', nombre: 'Ensalada' }, { codigo: 'SOPA_CREMA', nombre: 'Sopa y crema' },
    { codigo: 'PRINCIPAL', nombre: 'Plato principal' }, { codigo: 'POSTRE', nombre: 'Postre' },
    { codigo: 'MERIENDA', nombre: 'Merienda' }, { codigo: 'SALSA', nombre: 'Salsa' },
  ];
  cocinas = [
    { codigo: 'ESPANOLA', nombre: 'Española' }, { codigo: 'MEDITERRANEA', nombre: 'Mediterránea' },
    { codigo: 'ITALIANA', nombre: 'Italiana' }, { codigo: 'MEXICANA', nombre: 'Mexicana' },
    { codigo: 'ASIATICA', nombre: 'Asiática' }, { codigo: 'ARABE', nombre: 'Árabe' },
    { codigo: 'INTERNACIONAL', nombre: 'Internacional' },
  ];
  dificultades = [
    { codigo: 'FACIL', nombre: 'Fácil' }, { codigo: 'MEDIA', nombre: 'Media' },
    { codigo: 'DIFICIL', nombre: 'Difícil' }, { codigo: 'EXPERTO', nombre: 'Experto' },
  ];

  esEdicion(): boolean {
    return this.id() !== undefined;
  }

  ngOnInit() {
    this.buscarIngredientes();
    if (this.esEdicion()) {
      this.recetaService.obtener(Number(this.id())).subscribe({
        next: r => {
          this.datos = {
            titulo: r.titulo,
            descripcion: r.descripcion ?? '',
            tipoPlato: this.tiposPlato.find(t => t.nombre === r.tipoPlato)?.codigo ?? 'PRINCIPAL',
            tipoCocina: this.cocinas.find(c => c.nombre === r.tipoCocina)?.codigo ?? 'MEDITERRANEA',
            dificultad: this.dificultades.find(d => d.nombre === r.dificultad)?.codigo ?? 'FACIL',
            raciones: r.raciones,
            tiempoPreparacionMin: r.tiempoPreparacionMin,
            tiempoCoccionMin: r.tiempoCoccionMin ?? 0,
            ingredientes: [],
            pasos: [],
          };
          this.lineas.set(r.ingredientes.map(i => ({
            idIngrediente: i.idIngrediente, nombre: i.ingrediente, cantidad: i.cantidad, unidad: i.unidad,
          })));
          this.pasos.set(r.pasos.map(p => p.descripcion));
        },
        error: () => this.error.set('No se ha podido cargar la receta'),
      });
    }
  }

  buscarIngredientes() {
    this.ingredienteService.buscar(this.busqueda, 0).subscribe({
      next: p => this.opciones.set(p.contenido),
      error: () => this.error.set('No se han podido cargar los ingredientes'),
    });
  }

  anadirIngrediente() {
    const elegido = this.opciones().find(o => o.id === this.nuevoId);
    if (!elegido || this.nuevaCantidad <= 0) return;
    this.lineas.update(lista => [...lista, {
      idIngrediente: elegido.id, nombre: elegido.nombre, cantidad: this.nuevaCantidad, unidad: this.nuevaUnidad,
    }]);
    this.nuevoId = null;
  }

  quitarIngrediente(indice: number) {
    this.lineas.update(lista => lista.filter((_, i) => i !== indice));
  }

  anadirPaso() {
    if (this.nuevoPaso.trim() === '') return;
    this.pasos.update(lista => [...lista, this.nuevoPaso.trim()]);
    this.nuevoPaso = '';
  }

  quitarPaso(indice: number) {
    this.pasos.update(lista => lista.filter((_, i) => i !== indice));
  }

  nombreDificultad(): string {
    return this.dificultades.find(d => d.codigo === this.datos.dificultad)?.nombre ?? '';
  }

  guardar() {
    const peticion: RecetaRequest = {
      ...this.datos,
      ingredientes: this.lineas().map(l => ({ idIngrediente: l.idIngrediente, cantidad: l.cantidad, unidad: l.unidad })),
      pasos: this.pasos().map((descripcion, i) => ({ numero: i + 1, descripcion })),
    };
    const peticionHttp = this.esEdicion()
      ? this.recetaService.actualizar(Number(this.id()), peticion)
      : this.recetaService.crear(peticion);

    this.guardando.set(true);
    this.error.set('');
    peticionHttp.subscribe({
      next: r => {
        this.guardando.set(false);
        this.avisar(this.esEdicion() ? 'Receta actualizada' : 'Receta creada');
        this.router.navigate(['/app/buscar/receta', r.id], { replaceUrl: true });
      },
      error: err => {
        this.guardando.set(false);
        this.error.set(err.error?.detail ?? 'No se ha podido guardar la receta');
      },
    });
  }

  private async avisar(mensaje: string) {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2000, color: 'success' });
    await toast.present();
  }
}
