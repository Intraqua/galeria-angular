import { Directive, output } from '@angular/core';

const DISTANCIA_MINIMA = 50; // píxeles

// Directiva de atributo: añade a cualquier elemento el gesto de deslizar el dedo.
// Uso: <div appDeslizar (haciaIzquierda)="..." (haciaDerecha)="...">
@Directive({
  selector: '[appDeslizar]',
  host: {
    '(touchstart)': 'empezar($event)',
    '(touchend)': 'terminar($event)',
  },
})
export class Deslizar {
  readonly haciaIzquierda = output<void>();
  readonly haciaDerecha = output<void>();

  private inicio: { x: number; y: number } | null = null;

  protected empezar(evento: TouchEvent): void {
    // Con dos dedos se está haciendo zoom, y con la página ampliada el dedo
    // sirve para moverse por la foto. En esos casos no cuenta como deslizar.
    const ampliada = (window.visualViewport?.scale ?? 1) > 1.01;
    const dedo = evento.touches.length === 1 && !ampliada ? evento.touches[0] : null;
    this.inicio = dedo && { x: dedo.clientX, y: dedo.clientY };
  }

  protected terminar(evento: TouchEvent): void {
    if (!this.inicio) return;
    const dedo = evento.changedTouches[0];
    const x = dedo.clientX - this.inicio.x;
    const y = dedo.clientY - this.inicio.y;
    this.inicio = null;

    // Solo vale si el movimiento es largo y más horizontal que vertical
    if (Math.abs(x) < DISTANCIA_MINIMA || Math.abs(x) < Math.abs(y)) return;
    if (x < 0) {
      this.haciaIzquierda.emit();
    } else {
      this.haciaDerecha.emit();
    }
  }
}
