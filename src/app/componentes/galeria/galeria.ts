import { Component, computed, inject, signal } from '@angular/core';
import { FiltroCategoria, Imagen, OpcionFiltro } from '../../modelos/imagen';
import { Favoritos } from '../../servicios/favoritos';
import { normalizar } from '../../utilidades/texto';
import { BarraFiltros } from '../barra-filtros/barra-filtros';
import { TarjetaImagen } from '../tarjeta-imagen/tarjeta-imagen';
import { Visor } from '../visor/visor';

// Componente principal. Tiene el array de imágenes y el estado de la galería
// (filtros y visor). Los demás componentes reciben de aquí lo que pintan.
@Component({
  selector: 'app-galeria',
  imports: [BarraFiltros, TarjetaImagen, Visor],
  templateUrl: './galeria.html',
  styleUrl: './galeria.scss',
})
export class Galeria {
  protected readonly favoritos = inject(Favoritos);

  // Array con todas las imágenes de la galería
  readonly imagenes: Imagen[] = [
    {
      id: 'venus',
      titulo: 'Venus sin nubes',
      descripcion:
        'Un radar atravesó las nubes de Venus para dibujar su relieve. Es una vista hecha por ordenador con los datos de la nave Magallanes, y el color no es real.',
      alt: 'Esfera anaranjada de Venus cruzada por una franja clara de montañas y fracturas',
      categoria: 'Planetas',
      fecha: 'Publicada en 1991',
      credito: 'NASA/JPL',
      ficha: 'https://images.nasa.gov/details/PIA00104',
      miniatura: 'imagenes/venus-mini.webp',
      grande: 'imagenes/venus.webp',
    },
    {
      id: 'jupiter',
      titulo: 'La Gran Mancha Roja',
      descripcion:
        'Es una tormenta de Júpiter más ancha que la Tierra. La Voyager 1 la fotografió en 1979 con varios filtros de color que después se combinaron.',
      alt: 'Óvalo rojizo de la Gran Mancha Roja rodeado de remolinos de nubes blancas, ocres y azules',
      categoria: 'Planetas',
      fecha: '1979',
      credito: 'NASA/JPL',
      ficha: 'https://images.nasa.gov/details/PIA01384',
      miniatura: 'imagenes/jupiter-mini.webp',
      grande: 'imagenes/jupiter.webp',
    },
    {
      id: 'saturno',
      titulo: 'Saturno y sus anillos',
      descripcion:
        'Retrato tomado por la Voyager 2 cuando se acercaba al planeta. Los tres puntos blancos de la izquierda son lunas.',
      alt: 'Saturno de color crema con los anillos inclinados y tres lunas pequeñas a la izquierda',
      categoria: 'Planetas',
      fecha: '1981',
      credito: 'NASA/JPL',
      ficha: 'https://images.nasa.gov/details/PIA01364',
      miniatura: 'imagenes/saturno-mini.webp',
      grande: 'imagenes/saturno.webp',
    },
    {
      id: 'neptuno',
      titulo: 'Neptuno',
      descripcion:
        'Una de las últimas fotos del planeta entero que hizo la Voyager 2, a unos siete millones de kilómetros. En el centro se ve la Gran Mancha Oscura.',
      alt: 'Neptuno de color azul intenso con una mancha oscura y nubes blancas alargadas',
      categoria: 'Planetas',
      fecha: '1989',
      credito: 'NASA/JPL',
      ficha: 'https://images.nasa.gov/details/PIA01492',
      miniatura: 'imagenes/neptuno-mini.webp',
      grande: 'imagenes/neptuno.webp',
    },
    {
      id: 'laguna',
      titulo: 'Nebulosa de la Laguna',
      descripcion:
        'Nubes de polvo y estrellas recién nacidas en la constelación de Sagitario. La hizo el telescopio Spitzer con luz infrarroja, que el ojo no ve, y por eso los colores son asignados.',
      alt: 'Nube de gas con el centro amarillo y rojo, rodeada de filamentos verdes y estrellas azules',
      categoria: 'Nebulosas y galaxias',
      fecha: 'Publicada en 2011',
      credito: 'NASA/JPL-Caltech',
      ficha: 'https://images.nasa.gov/details/PIA14728',
      miniatura: 'imagenes/laguna-mini.webp',
      grande: 'imagenes/laguna.webp',
    },
    {
      id: 'helice',
      titulo: 'Nebulosa de la Hélice',
      descripcion:
        'Capas de gas que expulsó una estrella parecida al Sol al final de su vida. La NASA publicó esta vista por el cuarto aniversario del lanzamiento del telescopio Spitzer.',
      alt: 'Anillo de gas blanquecino y rojizo con el centro oscuro, parecido a un ojo',
      categoria: 'Nebulosas y galaxias',
      fecha: 'Publicada en 2007',
      credito: 'NASA/JPL-Caltech',
      ficha: 'https://images.nasa.gov/details/PIA09962',
      miniatura: 'imagenes/helice-mini.webp',
      grande: 'imagenes/helice.webp',
    },
    {
      id: 'carina',
      titulo: 'Nebulosa de Carina',
      descripcion:
        'Las estrellas más grandes de esta nebulosa empujan y rompen las nubes que las rodean. Es una imagen infrarroja del telescopio Spitzer.',
      alt: 'Nubes de color rosa oscuro con huecos negros y una estrella muy brillante en el centro',
      categoria: 'Nebulosas y galaxias',
      fecha: 'Publicada en 2013',
      credito: 'NASA/JPL-Caltech',
      ficha: 'https://images.nasa.gov/details/PIA17257',
      miniatura: 'imagenes/carina-mini.webp',
      grande: 'imagenes/carina.webp',
    },
    {
      id: 'ic342',
      titulo: 'Galaxia IC 342',
      descripcion:
        'Una galaxia espiral en la que el polvo forma un dibujo parecido a una telaraña. El centro es la parte que más brilla en infrarrojo.',
      alt: 'Galaxia espiral vista de frente con brazos verdosos, puntos anaranjados y el centro blanco',
      categoria: 'Nebulosas y galaxias',
      fecha: 'Publicada en 2011',
      credito: 'NASA/JPL-Caltech',
      ficha: 'https://images.nasa.gov/details/PIA14402',
      miniatura: 'imagenes/ic342-mini.webp',
      grande: 'imagenes/ic342.webp',
    },
    {
      id: 'canica-azul',
      titulo: 'La canica azul',
      descripcion:
        'La Tierra vista por la tripulación del Apolo 17 de camino a la Luna. Se distinguen casi toda la costa de África, Madagascar y la Antártida.',
      alt: 'La Tierra completa sobre fondo negro, con África arriba y la Antártida blanca abajo',
      categoria: 'La Tierra',
      fecha: '7 de diciembre de 1972',
      credito: 'NASA/JSC',
      ficha: 'https://images.nasa.gov/details/as17-148-22727',
      miniatura: 'imagenes/canica-azul-mini.webp',
      grande: 'imagenes/canica-azul.webp',
    },
    {
      id: 'isabel',
      titulo: 'El ojo del huracán Isabel',
      descripcion:
        'Lo fotografió un miembro de la Expedición 7 desde la Estación Espacial Internacional.',
      alt: 'Espiral de nubes blancas con el agujero del ojo del huracán y la curva de la Tierra al fondo',
      categoria: 'La Tierra',
      fecha: '15 de septiembre de 2003',
      credito: 'NASA/JSC',
      ficha: 'https://images.nasa.gov/details/iss007e14883',
      miniatura: 'imagenes/isabel-mini.webp',
      grande: 'imagenes/isabel.webp',
    },
    {
      id: 'aurora',
      titulo: 'Aurora desde la estación',
      descripcion:
        'Las auroras aparecen cuando el viento solar altera el campo magnético de la Tierra. Arriba se ve parte de la Estación Espacial Internacional.',
      alt: 'Resplandor verde y rojo de una aurora sobre el horizonte curvo de la Tierra, de noche',
      categoria: 'La Tierra',
      fecha: '3 de marzo de 2012',
      credito: 'NASA/JSC',
      ficha: 'https://images.nasa.gov/details/iss030e119777',
      miniatura: 'imagenes/aurora-mini.webp',
      grande: 'imagenes/aurora.webp',
    },
    {
      id: 'corea',
      titulo: 'Corea de noche',
      descripcion:
        'El punto más brillante es Seúl. Corea del Norte queda casi a oscuras, entre Corea del Sur y China, y parece parte del mar.',
      alt: 'Luces doradas de ciudades en Corea del Sur y China, con una zona negra entre ellas',
      categoria: 'La Tierra',
      fecha: '30 de enero de 2014',
      credito: 'NASA/JSC',
      ficha: 'https://images.nasa.gov/details/iss038e038300',
      miniatura: 'imagenes/corea-mini.webp',
      grande: 'imagenes/corea.webp',
    },
    {
      id: 'puesta-tierra',
      titulo: 'La Tierra se pone tras la Luna',
      descripcion:
        'La tripulación de Artemis II hizo esta foto por la ventana de la nave Orion al sobrevolar la Luna. En la parte oscura de la Tierra era de noche.',
      alt: 'Arco iluminado de la Tierra por detrás del horizonte de la Luna, lleno de cráteres',
      categoria: 'Misiones',
      fecha: '6 de abril de 2026',
      credito: 'NASA/JSC',
      ficha: 'https://images.nasa.gov/details/art002e009288',
      miniatura: 'imagenes/puesta-tierra-mini.webp',
      grande: 'imagenes/puesta-tierra.webp',
    },
    {
      id: 'estacion',
      titulo: 'La estación en 2000',
      descripcion:
        'Así era la Estación Espacial Internacional en sus primeros años de montaje, vista desde el transbordador Atlantis. Le faltaba todavía la mayor parte de los módulos.',
      alt: 'Estación espacial alargada con seis paneles solares sobre la Tierra cubierta de nubes',
      categoria: 'Misiones',
      fecha: 'Septiembre de 2000',
      credito: 'NASA/JSC',
      ficha: 'https://images.nasa.gov/details/sts106-712-028',
      miniatura: 'imagenes/estacion-mini.webp',
      grande: 'imagenes/estacion.webp',
    },
    {
      id: 'huella',
      titulo: 'Una huella en la Luna',
      descripcion:
        'La dejó la bota de un astronauta del Apolo 11. Las cruces finas las ponía la cámara para corregir deformaciones de la película y poder medir sobre la foto.',
      alt: 'Huella de una bota con surcos marcada en el polvo gris de la Luna',
      categoria: 'Misiones',
      fecha: '20 de julio de 1969',
      credito: 'NASA/JSC',
      ficha: 'https://images.nasa.gov/details/as11-40-5878',
      miniatura: 'imagenes/huella-mini.webp',
      grande: 'imagenes/huella.webp',
    },
    {
      id: 'perseverance',
      titulo: 'Perseverance mira atrás',
      descripcion:
        'El vehículo de la NASA en Marte fotografía sus propias rodadas. Acababa de recorrer 109 metros conduciendo solo.',
      alt: 'Parte superior del vehículo Perseverance y las marcas de sus ruedas en el suelo rojizo de Marte',
      categoria: 'Misiones',
      fecha: '1 de julio de 2021',
      credito: 'NASA/JPL-Caltech',
      ficha: 'https://images.nasa.gov/details/PIA24741',
      miniatura: 'imagenes/perseverance-mini.webp',
      grande: 'imagenes/perseverance.webp',
    },
  ];

  // Estado de los filtros
  readonly busqueda = signal('');
  readonly categoria = signal<FiltroCategoria>('Todas');
  readonly soloFavoritas = signal(false);

  // Botones de categoría, cada uno con cuántas imágenes tiene
  protected readonly opciones: OpcionFiltro[] = [
    { nombre: 'Todas', total: this.imagenes.length },
    this.contar('Planetas'),
    this.contar('Nebulosas y galaxias'),
    this.contar('La Tierra'),
    this.contar('Misiones'),
  ];

  // Imágenes que cumplen todos los filtros. computed() la vuelve a calcular
  // sola cuando cambia alguna de las signals que se leen dentro.
  readonly imagenesVisibles = computed(() => {
    const texto = normalizar(this.busqueda());
    const categoria = this.categoria();

    return this.imagenes.filter(
      (imagen) =>
        (categoria === 'Todas' || imagen.categoria === categoria) &&
        (!this.soloFavoritas() || this.favoritos.esFavorita(imagen.id)) &&
        normalizar(imagen.titulo + ' ' + imagen.descripcion).includes(texto),
    );
  });

  // Estado del visor. Guarda su propia lista para que no cambie
  // si se quita un favorito mientras está abierto.
  protected readonly visorAbierto = signal(false);
  protected readonly imagenesVisor = signal<Imagen[]>([]);
  protected readonly indiceVisor = signal(0);

  protected abrirVisor(indice: number): void {
    this.imagenesVisor.set(this.imagenesVisibles());
    this.indiceVisor.set(indice);
    this.visorAbierto.set(true);
  }

  // Si la lista ha cambiado con el visor abierto, la tarjeta puede no existir.
  // Entonces el foco pasa al texto «Mostrando...» para no perderse.
  protected cerrarVisor(resultado: HTMLElement): void {
    this.visorAbierto.set(false);
    if (this.imagenesVisibles().length !== this.imagenesVisor().length) resultado.focus();
  }

  // En la lista de favoritas, al quitar una desaparece su tarjeta
  protected alternarFavorita(id: string, resultado: HTMLElement): void {
    this.favoritos.alternar(id);
    if (this.soloFavoritas()) resultado.focus();
  }

  protected quitarFiltros(): void {
    this.busqueda.set('');
    this.categoria.set('Todas');
    this.soloFavoritas.set(false);
  }

  private contar(nombre: FiltroCategoria): OpcionFiltro {
    const total = this.imagenes.filter((imagen) => imagen.categoria === nombre).length;
    return { nombre, total };
  }
}
