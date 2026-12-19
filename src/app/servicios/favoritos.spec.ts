import { TestBed } from '@angular/core/testing';
import { Favoritos } from './favoritos';

describe('Favoritos', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('marca y desmarca una imagen', () => {
    const favoritos = TestBed.inject(Favoritos);
    favoritos.alternar('venus');
    expect(favoritos.esFavorita('venus')).toBe(true);
    favoritos.alternar('venus');
    expect(favoritos.esFavorita('venus')).toBe(false);
  });

  it('recuerda las favoritas al volver a cargar la página', () => {
    TestBed.inject(Favoritos).alternar('aurora');

    // Al reiniciar TestBed se crea un servicio nuevo, como al recargar
    TestBed.resetTestingModule();
    expect(TestBed.inject(Favoritos).ids()).toEqual(['aurora']);
  });

  it('funciona aunque localStorage esté bloqueado o tenga datos estropeados', () => {
    localStorage.setItem('galeria-favoritos', '{esto no es una lista');
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado');
    });

    const favoritos = TestBed.inject(Favoritos);
    expect(favoritos.ids()).toEqual([]);
    favoritos.alternar('venus');
    expect(favoritos.esFavorita('venus')).toBe(true);
  });
});
