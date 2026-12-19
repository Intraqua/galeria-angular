import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Deslizar } from './deslizar';

// Componente pequeño solo para probar la directiva
@Component({
  imports: [Deslizar],
  template: `<div
    appDeslizar
    (haciaIzquierda)="gestos.push('izquierda')"
    (haciaDerecha)="gestos.push('derecha')"
  ></div>`,
})
class Prueba {
  gestos: string[] = [];
}

describe('Deslizar', () => {
  function deslizar(x: number, y: number): string[] {
    const fixture = TestBed.createComponent(Prueba);
    fixture.detectChanges();
    const caja = fixture.nativeElement.querySelector('div') as HTMLElement;

    const inicio = new Event('touchstart');
    Object.assign(inicio, { touches: [{ clientX: 200, clientY: 200 }] });
    const final = new Event('touchend');
    Object.assign(final, { changedTouches: [{ clientX: 200 + x, clientY: 200 + y }] });

    caja.dispatchEvent(inicio);
    caja.dispatchEvent(final);
    return fixture.componentInstance.gestos;
  }

  it('distingue si el dedo va a la izquierda o a la derecha', () => {
    expect(deslizar(-120, 10)).toEqual(['izquierda']);
    expect(deslizar(120, 10)).toEqual(['derecha']);
  });

  it('no hace caso de los toques cortos ni del movimiento vertical', () => {
    expect(deslizar(-20, 0)).toEqual([]);
    expect(deslizar(60, 200)).toEqual([]);
  });

  it('no cambia de imagen si la página está ampliada', () => {
    vi.stubGlobal('visualViewport', { scale: 2.5 });
    expect(deslizar(-120, 10)).toEqual([]);
    vi.unstubAllGlobals();
  });
});
