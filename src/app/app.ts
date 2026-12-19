import { Component } from '@angular/core';
import { Galeria } from './componentes/galeria/galeria';

// Componente raíz: pone la cabecera, la galería y el pie
@Component({
  selector: 'app-root',
  imports: [Galeria],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly titulo = 'Galería del espacio';
}
