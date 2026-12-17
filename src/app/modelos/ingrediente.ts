export interface IngredienteDato {
  id: number;
  nombre: string;
  slug: string;
  categoria: string;
  caloriasPor100g: number | null;
  precioKg: number | null;
  aptoVegetariano: boolean;
  contieneGluten: boolean;
}
