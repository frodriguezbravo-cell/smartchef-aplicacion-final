import { Coleccion, Comida, Usuario } from '../modelos/historial';

export const USUARIO: Usuario = {
  nombre: 'Julián Delgado',
  nombreCorto: 'Julián',
  email: 'julian.cocina@email.com',
  foto: 'assets/fotos/perfil.jpg',
  fotoChef: 'assets/fotos/avatar-chef.jpg',
  hogar: '1 persona',
  foco: 'Desperdicio Cero',
  preferencias: [
    { nombre: 'Porciones Individuales', valor: 'Activado' },
    { nombre: 'Vegetariano / Flexitariano', valor: 'Ocasional' },
    { nombre: 'Intolerancia al Gluten', valor: 'No' },
    { nombre: 'Presupuesto Mensual', valor: 'Moderado' },
  ],
};

export const COMIDAS_HOY: Comida[] = [
  { id: 1, momento: 'Desayuno', nombre: 'Huevos revueltos con aguacate', emoji: '🍳', kcal: 320 },
  { id: 2, momento: 'Almuerzo', nombre: 'Tallarines rústicos con tomate', emoji: '🍝', kcal: 580, recetaId: 3 },
];

export const COLECCIONES: Coleccion[] = [
  { id: 1, nombre: 'Cenas Rápidas', foto: 'assets/fotos/pollo-asado.jpg', total: 5, recetas: [8, 9] },
  { id: 2, nombre: 'Prep Semanal', foto: 'assets/fotos/ensalada.jpg', total: 3, recetas: [6, 7] },
  { id: 3, nombre: 'Bajo en Carbohidratos', foto: 'assets/fotos/tarta-chocolate.jpg', total: 8, recetas: [4] },
];
