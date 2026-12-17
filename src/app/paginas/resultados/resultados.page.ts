import { Component, inject, input, OnInit, signal } from '@angular/core';
import { IonContent, IonChip, IonBackButton, IonButton, IonSpinner, IonNote } from '@ionic/angular';
import { RecetaService } from '../../servicios/receta.service';
import { BuscarPorIngredientesRequest, Coincidencia } from '../../modelos/receta';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-resultados',
  templateUrl: './resultados.page.html',
  styleUrls: ['./resultados.page.scss'],
  imports: [IonContent, IonChip, IonBackButton, IonButton, IonSpinner, IonNote,
            TarjetaRecetaComponent, EstadoVacioComponent],
})
export class ResultadosPage implements OnInit {
  private recetaService = inject(RecetaService);

  ids = input<string>();

  coincidencias = signal<Coincidencia[]>([]);
  cargando = signal(false);
  error = signal('');

  vegetariana = false;
  sinGluten = false;
  rapida = false;
  economica = false;

  ngOnInit() {
    this.buscar();
  }

  buscar() {
    const ids = (this.ids() ?? '').split(',').filter(x => x !== '').map(Number);
    const datos: BuscarPorIngredientesRequest = {
      idsIngredientes: ids,
      vegetariana: this.vegetariana,
      sinGluten: this.sinGluten,
      rapida: this.rapida,
      economica: this.economica,
    };
    this.cargando.set(true);
    this.error.set('');
    this.recetaService.buscarPorIngredientes(datos).subscribe({
      next: lista => {
        this.coincidencias.set(lista);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se ha podido hacer la búsqueda');
        this.cargando.set(false);
      },
    });
  }

  quitarFiltros() {
    this.vegetariana = false;
    this.sinGluten = false;
    this.rapida = false;
    this.economica = false;
    this.buscar();
  }
}
