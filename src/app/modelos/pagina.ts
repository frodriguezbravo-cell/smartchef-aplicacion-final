/** Una página de la API (PaginaDto en Java). Trae más campos
 *  (pagina, tamano, totalElementos…), pero solo nos hace falta la lista.
 *  OJO: en nuestra API la lista se llama «contenido», no «content». */
export interface Pagina<T> {
  contenido: T[];
}

// Uso: Pagina<RecetaTarjeta>
