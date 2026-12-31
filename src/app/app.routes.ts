import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'bienvenida', pathMatch: 'full' },

  { path: 'bienvenida',
    loadComponent: () => import('./paginas/bienvenida/bienvenida.page').then(m => m.BienvenidaPage) },
  { path: 'onboarding',
    loadComponent: () => import('./paginas/onboarding/onboarding.page').then(m => m.OnboardingPage) },
  { path: 'registro',
    loadComponent: () => import('./paginas/registro/registro.page').then(m => m.RegistroPage) },
  { path: 'login',
    loadComponent: () => import('./paginas/login/login.page').then(m => m.LoginPage) },

  { path: 'app',
    loadComponent: () => import('./paginas/tabs/tabs.page').then(m => m.TabsPage),
    children: [
      { path: 'inicio',
        loadComponent: () => import('./paginas/inicio/inicio.page').then(m => m.InicioPage) },
      { path: 'inicio/perfil',
        loadComponent: () => import('./paginas/perfil/perfil.page').then(m => m.PerfilPage) },
      { path: 'inicio/notificaciones',
        loadComponent: () => import('./paginas/notificaciones/notificaciones.page').then(m => m.NotificacionesPage) },
      { path: 'inicio/ajustes',
        loadComponent: () => import('./paginas/ajustes/ajustes.page').then(m => m.AjustesPage) },
      { path: 'inicio/receta/:id',
        loadComponent: () => import('./paginas/receta-detalle/receta-detalle.page').then(m => m.RecetaDetallePage) },

      { path: 'despensa',
        loadComponent: () => import('./paginas/despensa/despensa.page').then(m => m.DespensaPage) },
      { path: 'despensa/lista-compra',
        loadComponent: () => import('./paginas/lista-compra/lista-compra.page').then(m => m.ListaCompraPage) },

      { path: 'buscar',
        loadComponent: () => import('./paginas/buscar/buscar.page').then(m => m.BuscarPage) },
      { path: 'buscar/resultados',
        loadComponent: () => import('./paginas/resultados/resultados.page').then(m => m.ResultadosPage) },
      { path: 'buscar/favoritos',
        loadComponent: () => import('./paginas/favoritos/favoritos.page').then(m => m.FavoritosPage) },
      { path: 'buscar/colecciones',
        loadComponent: () => import('./paginas/colecciones/colecciones.page').then(m => m.ColeccionesPage) },
      { path: 'buscar/colecciones/:id',
        loadComponent: () => import('./paginas/coleccion-detalle/coleccion-detalle.page').then(m => m.ColeccionDetallePage) },
      { path: 'buscar/receta/:id',
        loadComponent: () => import('./paginas/receta-detalle/receta-detalle.page').then(m => m.RecetaDetallePage) },

      { path: 'historial',
        loadComponent: () => import('./paginas/historial/historial.page').then(m => m.HistorialPage) },
      { path: 'historial/receta/:id',
        loadComponent: () => import('./paginas/receta-detalle/receta-detalle.page').then(m => m.RecetaDetallePage) },

      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    ],
  },

  { path: 'ingrediente/:id',
    loadComponent: () => import('./paginas/ingrediente/ingrediente.page').then(m => m.IngredientePage) },
  { path: 'crear-receta',
    loadComponent: () => import('./paginas/crear-receta/crear-receta.page').then(m => m.CrearRecetaPage) },
  { path: 'crear-receta/:id',
    loadComponent: () => import('./paginas/crear-receta/crear-receta.page').then(m => m.CrearRecetaPage) },
  { path: 'registrar-comida',
    loadComponent: () => import('./paginas/registrar-comida/registrar-comida.page').then(m => m.RegistrarComidaPage) },

  { path: '**',
    loadComponent: () => import('./paginas/no-encontrada/no-encontrada.page').then(m => m.NoEncontradaPage) },
];
