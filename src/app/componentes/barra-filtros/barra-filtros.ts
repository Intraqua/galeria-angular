import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { COLORES, FiltroCategoria, OpcionFiltro } from '../../modelos/imagen';

// Buscador, botones de categoría y botón de favoritas.
// Los model() se enlazan en los dos sentidos: esta barra los cambia y la galería se entera.
@Component({
  selector: 'app-barra-filtros',
  imports: [FormsModule],
  templateUrl: './barra-filtros.html',
  styleUrl: './barra-filtros.scss',
})
export class BarraFiltros {
  readonly opciones = input.required<OpcionFiltro[]>();
  readonly totalFavoritas = input(0);

  readonly busqueda = model('');
  readonly categoria = model<FiltroCategoria>('Todas');
  readonly soloFavoritas = model(false);

  protected readonly colores = COLORES;
}
