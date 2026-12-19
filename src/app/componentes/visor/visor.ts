import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Deslizar } from '../../directivas/deslizar';
import { COLORES, Imagen } from '../../modelos/imagen';
import { Favoritos } from '../../servicios/favoritos';

export const SEGUNDOS_POR_IMAGEN = 6;

// Muestra una imagen a pantalla completa y permite pasar a las demás.
// Usa <dialog>, que ya se encarga de cerrar con Esc, de que el tabulador
// no llegue a la página de detrás y de devolver el foco a la tarjeta al cerrar.
@Component({
  selector: 'app-visor',
  imports: [Deslizar],
  templateUrl: './visor.html',
  styleUrl: './visor.scss',
  host: {
    '(document:keydown.arrowleft)': 'anterior()',
    '(document:keydown.arrowright)': 'siguiente()',
  },
})
export class Visor {
  protected readonly favoritos = inject(Favoritos);

  readonly imagenes = input.required<Imagen[]>();
  readonly indice = model.required<number>();
  readonly cerrado = output<void>();

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  protected readonly segundos = SEGUNDOS_POR_IMAGEN;
  protected readonly enMarcha = signal(false);
  protected readonly actual = computed(() => this.imagenes()[this.indice()]);
  protected readonly hayVarias = computed(() => this.imagenes().length > 1);
  protected readonly color = computed(() => COLORES[this.actual().categoria]);

  constructor() {
    // El <dialog> solo se puede abrir cuando ya está en la página
    afterNextRender(() => this.dialogo().nativeElement.showModal());

    // Pase automático: programa el cambio a la siguiente imagen. El effect se
    // repite cada vez que cambia el índice, y antes borra el temporizador anterior.
    effect((alLimpiar) => {
      this.indice();
      if (!this.enMarcha()) return;
      const temporizador = setTimeout(() => this.siguiente(), SEGUNDOS_POR_IMAGEN * 1000);
      alLimpiar(() => clearTimeout(temporizador));
    });
  }

  // El resto de la división (%) hace que después de la última venga la primera
  protected siguiente(): void {
    this.indice.set((this.indice() + 1) % this.imagenes().length);
  }

  protected anterior(): void {
    const total = this.imagenes().length;
    this.indice.set((this.indice() - 1 + total) % total);
  }

  protected alternarPase(): void {
    this.enMarcha.update((valor) => !valor);
  }

  // Al cerrar el <dialog> salta su evento close, y ahí se avisa a la galería
  protected cerrar(): void {
    this.dialogo().nativeElement.close();
  }
}
