import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Galeria } from './galeria';

describe('Galeria', () => {
  let fixture: ComponentFixture<Galeria>;
  let galeria: Galeria;
  let pagina: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    // El navegador simulado de las pruebas no sabe abrir un <dialog>
    HTMLDialogElement.prototype.showModal = vi.fn();

    fixture = TestBed.createComponent(Galeria);
    galeria = fixture.componentInstance;
    pagina = fixture.nativeElement;
    await fixture.whenStable();
  });

  const titulos = () => [...pagina.querySelectorAll('article h2')].map((h2) => h2.textContent);
  const boton = (texto: string) =>
    [...pagina.querySelectorAll('button')].find((b) => b.textContent!.includes(texto))!;

  async function buscar(texto: string) {
    const campo = pagina.querySelector('input')!;
    campo.value = texto;
    campo.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  it('pinta una tarjeta por cada imagen del array', () => {
    expect(galeria.imagenes.length).toBe(16);
    expect(titulos().length).toBe(16);
  });

  it('no repite ningún id y todas las imágenes tienen texto alternativo', () => {
    const ids = galeria.imagenes.map((imagen) => imagen.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(galeria.imagenes.every((imagen) => imagen.alt.length > 0)).toBe(true);
  });

  it('filtra por categoría y cuenta las imágenes de cada una', async () => {
    const planetas = boton('Planetas');
    expect(planetas.textContent).toContain('4');

    planetas.click();
    await fixture.whenStable();

    expect(titulos().length).toBe(4);
    expect(galeria.imagenesVisibles().every((i) => i.categoria === 'Planetas')).toBe(true);
    expect(planetas.getAttribute('aria-pressed')).toBe('true');
    expect(pagina.querySelector('.resultado')!.textContent).toContain('Mostrando 4 de 16');
  });

  it('busca sin distinguir tildes ni mayúsculas', async () => {
    await buscar('HURACAN');
    expect(titulos().length).toBe(1);
    expect(titulos()[0]).toContain('El ojo del huracán Isabel');
  });

  it('busca aunque haya espacios de más', async () => {
    await buscar('  gran   mancha   roja ');
    expect(titulos().length).toBe(1);
  });

  it('busca también en la descripción', async () => {
    await buscar('magallanes');
    expect(titulos()[0]).toContain('Venus');
  });

  it('avisa cuando no hay resultados y permite quitar los filtros', async () => {
    await buscar('submarino');
    expect(titulos().length).toBe(0);
    expect(pagina.textContent).toContain('No hay ninguna imagen con esos filtros');

    boton('Ver todas las imágenes').click();
    await fixture.whenStable();
    expect(titulos().length).toBe(16);
    expect(pagina.querySelector('input')!.value).toBe('');
  });

  it('muestra solo las favoritas, y un aviso si no hay ninguna', async () => {
    boton('Favoritas').click();
    await fixture.whenStable();
    expect(pagina.textContent).toContain('Todavía no tienes favoritas');

    boton('Ver todas las imágenes').click();
    await fixture.whenStable();
    pagina.querySelector<HTMLButtonElement>('article .favorita')!.click();
    boton('Favoritas').click();
    await fixture.whenStable();
    expect(titulos().length).toBe(1);
  });

  it('no pierde el foco del teclado al quitar una favorita de la lista', async () => {
    document.body.append(pagina);
    pagina.querySelector<HTMLButtonElement>('article .favorita')!.click();
    boton('Favoritas').click();
    await fixture.whenStable();

    pagina.querySelector<HTMLButtonElement>('article .favorita')!.click();
    await fixture.whenStable();
    expect(titulos().length).toBe(0);
    expect(document.activeElement).toBe(pagina.querySelector('.resultado'));
  });

  it('abre el visor con la imagen pulsada, dentro de la lista filtrada', async () => {
    expect(pagina.querySelector('app-visor')).toBeNull();
    boton('Misiones').click();
    await fixture.whenStable();

    pagina.querySelectorAll<HTMLButtonElement>('.ampliar')[1].click();
    await fixture.whenStable();

    expect(pagina.querySelector('#titulo-visor')!.textContent).toContain('La estación');
    expect(pagina.querySelector('.contador')!.textContent).toBe('2 de 4');
  });
});
