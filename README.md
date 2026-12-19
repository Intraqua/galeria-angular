# Galería del espacio

Galería de imágenes hecha con Angular 21 para la asignatura Desarrollo de Aplicaciones en Red.
Muestra 16 imágenes de la NASA repartidas en cuatro categorías.

Página publicada: <https://intraqua.github.io/galeria-angular/>

## Qué se puede hacer

- Filtrar por categoría. Cada botón indica cuántas imágenes tiene.
- Buscar por título o descripción, con o sin tildes.
- Marcar imágenes como favoritas. Se guardan en el navegador (`localStorage`).
- Ampliar una imagen a pantalla completa y pasar a las demás con los botones, con las flechas del
  teclado, deslizando el dedo o con la reproducción automática. Se cierra con el botón o con Esc.

## Cómo está organizado

```text
src/app/
  app.*                         Componente raíz: cabecera, galería y pie
  componentes/
    galeria/                    Componente principal: array de imágenes, filtros y visor
    barra-filtros/              Buscador, categorías y botón de favoritas
    tarjeta-imagen/             Una imagen de la galería
    visor/                      Imagen ampliada con su ficha
  directivas/deslizar.ts        Directiva para el gesto de deslizar el dedo
  servicios/favoritos.ts        Guarda y lee las favoritas
  modelos/imagen.ts             Interfaz Imagen, categorías y colores
  utilidades/texto.ts           Quita tildes y mayúsculas para buscar
public/imagenes/                Cada imagen en dos tamaños (normal y -mini)
```

`Galeria` guarda las imágenes en un array y lo recorre con `@for`. A cada `TarjetaImagen` le pasa sus
datos con `input()`, y la tarjeta le avisa con `output()` cuando se pulsa.

| Concepto de Angular   | Dónde se puede ver                                    |
| --------------------- | ----------------------------------------------------- |
| Interpolación         | `{{ imagen().titulo }}` en `tarjeta-imagen.html`      |
| Property binding      | `[src]="imagen().miniatura"` en `tarjeta-imagen.html` |
| Event binding         | `(click)="ampliar.emit()"` en `tarjeta-imagen.html`   |
| Class binding         | `[class.activo]="..."` en `barra-filtros.html`        |
| Two-way binding       | `[(ngModel)]="busqueda"` en `barra-filtros.html`      |
| Directivas de control | `@for`, `@empty` e `@if` en `galeria.html`            |
| Directiva propia      | `appDeslizar` en `visor.html`                         |

Bootstrap 5 se usa solo para la rejilla (`row`, `col-6`, `col-md-4`,
`col-lg-3`) y algunas utilidades. El resto
del diseño está en los ficheros `.scss` de cada componente.

## Cómo ejecutarlo

Hace falta Node.js 20.19, 22.12 o 24 (o una versión posterior de cada una).

```bash
npm install     # instala las dependencias
npm start       # deja la aplicación en http://localhost:4200
npm test        # pasa las pruebas unitarias
npm run build   # compila en dist/galeria-angular/browser
```

## Cómo publicarlo en GitHub Pages

El proyecto tiene que estar en un repositorio de GitHub llamado `galeria-angular`.

```bash
npm run deploy
```

Esta orden usa `angular-cli-ghpages`: compila la aplicación y sube el resultado a la rama `gh-pages`.
Después, en GitHub, en Settings > Pages, hay que elegir esa rama. La dirección base
`/galeria-angular/` ya está puesta en `angular.json`. Si el repositorio tiene otro nombre, hay que
cambiarla ahí.

## Créditos

Las imágenes son de la NASA. Se han reducido y pasado a WebP, y dos de ellas se han recortado un poco
por los bordes (el huracán Isabel y Perseverance). Este trabajo no está relacionado con la NASA ni
cuenta con su respaldo.

| Imagen                         | Crédito          | Ficha original                                                   |
| ------------------------------ | ---------------- | ---------------------------------------------------------------- |
| Venus sin nubes                | NASA/JPL         | [PIA00104](https://images.nasa.gov/details/PIA00104)             |
| La Gran Mancha Roja            | NASA/JPL         | [PIA01384](https://images.nasa.gov/details/PIA01384)             |
| Saturno y sus anillos          | NASA/JPL         | [PIA01364](https://images.nasa.gov/details/PIA01364)             |
| Neptuno                        | NASA/JPL         | [PIA01492](https://images.nasa.gov/details/PIA01492)             |
| Nebulosa de la Laguna          | NASA/JPL-Caltech | [PIA14728](https://images.nasa.gov/details/PIA14728)             |
| Nebulosa de la Hélice          | NASA/JPL-Caltech | [PIA09962](https://images.nasa.gov/details/PIA09962)             |
| Nebulosa de Carina             | NASA/JPL-Caltech | [PIA17257](https://images.nasa.gov/details/PIA17257)             |
| Galaxia IC 342                 | NASA/JPL-Caltech | [PIA14402](https://images.nasa.gov/details/PIA14402)             |
| La canica azul                 | NASA/JSC         | [as17-148-22727](https://images.nasa.gov/details/as17-148-22727) |
| El ojo del huracán Isabel      | NASA/JSC         | [iss007e14883](https://images.nasa.gov/details/iss007e14883)     |
| Aurora desde la estación       | NASA/JSC         | [iss030e119777](https://images.nasa.gov/details/iss030e119777)   |
| Corea de noche                 | NASA/JSC         | [iss038e038300](https://images.nasa.gov/details/iss038e038300)   |
| La Tierra se pone tras la Luna | NASA/JSC         | [art002e009288](https://images.nasa.gov/details/art002e009288)   |
| La estación en 2000            | NASA/JSC         | [sts106-712-028](https://images.nasa.gov/details/sts106-712-028) |
| Una huella en la Luna          | NASA/JSC         | [as11-40-5878](https://images.nasa.gov/details/as11-40-5878)     |
| Perseverance mira atrás        | NASA/JPL-Caltech | [PIA24741](https://images.nasa.gov/details/PIA24741)             |

Bootstrap tiene licencia MIT. La fuente es [Archivo](https://github.com/Omnibus-Type/Archivo), con licencia SIL
Open Font License 1.1. El texto de las dos licencias está en `public/licencias.txt`.
