import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Imagen } from '../../modelos/imagen';
import { SEGUNDOS_POR_IMAGEN, Visor } from './visor';

function crearImagen(id: string): Imagen {
  return {
    id,
    titulo: 'Título ' + id,
    descripcion: 'Descripción ' + id,
    alt: 'Texto alternativo ' + id,
    categoria: 'Planetas',
    fecha: '2000',
    credito: 'NASA',
    ficha: 'https://images.nasa.gov/details/' + id,
    miniatura: id + '-mini.webp',
    grande: id + '.webp',
  };
}

describe('Visor', () => {
  let fixture: ComponentFixture<Visor>;
  let visor: Visor;
  let pagina: HTMLElement;

  beforeEach(async () => {
    // Solo se simulan los temporizadores que usa el pase automático
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    localStorage.clear();
    HTMLDialogElement.prototype.showModal = vi.fn();
    HTMLDialogElement.prototype.close = function () {
      this.dispatchEvent(new Event('close'));
    };

    fixture = TestBed.createComponent(Visor);
    fixture.componentRef.setInput('imagenes', ['a', 'b', 'c'].map(crearImagen));
    fixture.componentRef.setInput('indice', 0);
    visor = fixture.componentInstance;
    pagina = fixture.nativeElement;
    fixture.detectChanges();
  });

  afterEach(() => vi.useRealTimers());

  const pulsar = (selector: string) => {
    pagina.querySelector<HTMLButtonElement>(selector)!.click();
    fixture.detectChanges();
  };
  const tecla = (key: string) => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key }));
    fixture.detectChanges();
  };

  it('se abre como ventana modal y muestra la ficha de la imagen', () => {
    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledTimes(1);
    expect(pagina.querySelector('img')!.alt).toBe('Texto alternativo a');
    expect(pagina.textContent).toContain('Crédito: NASA');
    expect(pagina.querySelector('.contador')!.textContent).toBe('1 de 3');
  });

  it('pasa a la siguiente y a la anterior con los botones', () => {
    pulsar('.siguiente');
    expect(pagina.querySelector('h2')!.textContent).toBe('Título b');
    pulsar('.anterior');
    expect(pagina.querySelector('h2')!.textContent).toBe('Título a');
  });

  it('se maneja con las flechas del teclado y da la vuelta al llegar al final', () => {
    tecla('ArrowLeft');
    expect(visor.indice()).toBe(2);
    tecla('ArrowRight');
    expect(visor.indice()).toBe(0);
  });

  it('avisa a la galería al cerrarse', () => {
    const avisar = vi.fn();
    visor.cerrado.subscribe(avisar);
    pulsar('.cerrar');
    expect(avisar).toHaveBeenCalledTimes(1);
  });

  it('en el pase automático cambia de imagen hasta que se pausa', () => {
    pulsar('.pase');
    vi.advanceTimersByTime(SEGUNDOS_POR_IMAGEN * 1000);
    fixture.detectChanges();
    expect(visor.indice()).toBe(1);

    pulsar('.pase');
    vi.advanceTimersByTime(SEGUNDOS_POR_IMAGEN * 5000);
    fixture.detectChanges();
    expect(visor.indice()).toBe(1);
  });

  it('esconde las flechas y el pase automático si solo hay una imagen', () => {
    fixture.componentRef.setInput('imagenes', [crearImagen('a')]);
    fixture.detectChanges();
    expect(pagina.querySelector('.flecha')).toBeNull();
    expect(pagina.querySelector('.pase')).toBeNull();
  });
});
