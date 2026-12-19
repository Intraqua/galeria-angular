import { Injectable, signal } from '@angular/core';

const CLAVE = 'galeria-favoritos';

// Guarda los id de las imágenes favoritas en el navegador (localStorage).
// Es un servicio porque lo usan dos componentes: la galería y el visor.
@Injectable({ providedIn: 'root' })
export class Favoritos {
  private readonly lista = signal<string[]>(this.leer());

  // Hacia fuera solo se puede leer; para cambiarla hay que usar alternar()
  readonly ids = this.lista.asReadonly();

  esFavorita(id: string): boolean {
    return this.lista().includes(id);
  }

  // Si ya era favorita la quita, y si no lo era la añade
  alternar(id: string): void {
    this.lista.update((ids) =>
      ids.includes(id) ? ids.filter((otro) => otro !== id) : [...ids, id],
    );
    this.guardar();
  }

  // localStorage puede estar bloqueado (por ejemplo, por la configuración del navegador).
  // En ese caso la galería funciona igual, pero no recuerda los favoritos.
  private leer(): string[] {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
      return Array.isArray(datos) ? datos.filter((id) => typeof id === 'string') : [];
    } catch {
      return [];
    }
  }

  private guardar(): void {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(this.lista()));
    } catch {
      // No se ha podido guardar: los favoritos duran hasta cerrar la página
    }
  }
}
