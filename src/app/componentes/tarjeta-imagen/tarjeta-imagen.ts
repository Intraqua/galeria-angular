import { Component, computed, input, output } from '@angular/core';
import { COLORES, Imagen } from '../../modelos/imagen';

// Representa una sola imagen. No guarda nada: recibe los datos con input()
// y avisa a la galería con output() cuando se pulsa algo.
@Component({
  selector: 'app-tarjeta-imagen',
  templateUrl: './tarjeta-imagen.html',
  styleUrl: './tarjeta-imagen.scss',
})
export class TarjetaImagen {
  readonly imagen = input.required<Imagen>();
  readonly favorita = input(false);

  readonly ampliar = output<void>();
  readonly alternarFavorita = output<void>();

  protected readonly color = computed(() => COLORES[this.imagen().categoria]);
}
