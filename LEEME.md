# SmartChef · App Angular + Ionic

App de SmartChef montada a partir del Figma, siguiendo el manual de AquaPedia
(Angular 22 · Ionic 9 · componentes standalone · estilo iOS).

## Cómo ponerla en marcha (WebStorm)

1. Crea el proyecto con el CLI, como en el paso 2 de los apuntes (elige **Standalone**):

       ionic start smartchef-app blank --type=angular

2. Copia **el contenido** de esta carpeta (`src/`, `capacitor.config.ts`, `CREDITOS.md`, `LEEME.md`)
   encima del proyecto recién creado y acepta **reemplazar** los ficheros.
   Después borra la carpeta `src/app/home/`, que ya no se usa.

3. Instala las dos fuentes (paso 9.4):

       cd smartchef-app
       npm install @fontsource/inter @fontsource/lora

4. Arráncala:

       ionic serve

   Se abre en http://localhost:8100. Pulsa F12 y luego Ctrl + Mayús + M para verla como un móvil.

## Paleta y fuentes

| Nombre | Color | Uso |
|---|---|---|
| primary · Terracota | `#D34E36` | botones, pestaña activa, chips activos |
| secondary · Albahaca | `#4E7966` | mensajes positivos, "Guardar en despensa" |
| texto · Cacao | `#2A1D20` | títulos y textos |
| fondo · Crema | `#FDFBF7` | fondo de todas las pantallas |
| danger | `#C53030` | avisos de caducidad |

Títulos en **Lora** (serif) y textos en **Inter**.

## Árbol de rutas

```
/                         → redirige a /bienvenida
/bienvenida               Cocina con lo que tienes a mano        (sin menú)
/onboarding               Añade tus ingredientes / Despensa e Historial (sin menú)
/registro                 Crear Cuenta                           (sin menú)
/app                      TabsPage (menú inferior)
  ├─ inicio               Hola de nuevo, Julián
  ├─ inicio/perfil        Perfil de Julián
  ├─ inicio/ajustes       Ajustes & Reportes
  ├─ inicio/receta/:id    Ficha de receta
  ├─ despensa             Mi Despensa
  ├─ despensa/lista-compra  Lista de Compras
  ├─ buscar               Buscador de Despensa
  ├─ buscar/resultados    Recetas Encontradas
  ├─ buscar/favoritos     Mis Favoritos
  ├─ buscar/colecciones   Mis Colecciones
  ├─ buscar/colecciones/:id  Cenas Rápidas…
  ├─ buscar/receta/:id    Ficha de receta
  ├─ historial            Historial Semanal
  └─ historial/receta/:id Ficha de receta
/ingrediente/:id          Ingrediente Despensa (":id" o "nuevo") (pantalla completa)
/crear-receta             Crear Receta                           (pantalla completa)
/registrar-comida         Registrar Comida                       (pantalla completa)
/**                       Página 404
```

## Cómo se llega a cada pantalla

- Bienvenida → **Empezar Ahora** → onboarding → **Empezar/Omitir** → Crear Cuenta → **Registrarme** → Inicio.
  **Ya tengo cuenta** entra directo.
- Inicio: la **foto** abre el Perfil; el **aviso rojo** abre la Despensa; la **tarjeta** abre la receta.
- Perfil: **Alertas de Caducidad** abre Ajustes & Reportes.
- Despensa: **🍳** abre la Lista de Compras, **+** crea un ingrediente y el **lápiz** lo edita.
- Buscar: **Buscar N recetas** → Recetas Encontradas. Favoritos y Colecciones cuelgan de esta pestaña
  (el botón de carpeta de Favoritos abre Colecciones y el de Colecciones abre Crear Receta).
- Historial: **Registrar otra comida** abre Registrar Comida; tocar una comida abre su receta.

## Árbol de componentes

```
componentes/
  tarjeta-receta   tarjeta grande (Inicio, Recetas Encontradas) → contiene app-chip-dificultad
  tarjeta-mini     tarjeta de la rejilla de Favoritos
  chip-dificultad  🟢 Fácil / Muy Fácil… (usa @switch)
  aviso            caja roja o verde de avisos (Inicio, Ajustes, Ingrediente)
  estado-vacio     mensaje de lista vacía con hueco <ng-content />
```
