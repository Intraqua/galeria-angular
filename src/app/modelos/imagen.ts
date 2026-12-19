export type Categoria = 'Planetas' | 'Nebulosas y galaxias' | 'La Tierra' | 'Misiones';

// Datos que tiene cada imagen de la galería
export interface Imagen {
  id: string;
  titulo: string;
  descripcion: string;
  alt: string; // descripción para quien usa un lector de pantalla
  categoria: Categoria;
  fecha: string;
  credito: string;
  ficha: string; // página de la imagen en la web de la NASA
  miniatura: string;
  grande: string;
}

// Lo que se puede elegir en los botones de filtro
export type FiltroCategoria = Categoria | 'Todas';

export interface OpcionFiltro {
  nombre: FiltroCategoria;
  total: number;
}

// Color que identifica a cada categoría en las tarjetas, los filtros y el visor
export const COLORES: Record<FiltroCategoria, string> = {
  Todas: '#f3f1ec',
  Planetas: '#f4b84a',
  'Nebulosas y galaxias': '#f58aa8',
  'La Tierra': '#74bdf7',
  Misiones: '#a8dbb0',
};
