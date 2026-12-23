import { Injectable, signal } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  descripcion: string;
  tallas: string[];
  colores: string[];
  img: string;
  destacado: boolean;
  disponible: boolean;
  fotos?: { color: string; img: string }[];
}

@Injectable({
  providedIn: 'root'
})
export class Productos {
  productos = signal<Producto[]>([
    {
      id: 1,
      nombre: 'Conjunto aria ',
      precio: 70000,
      categoria: 'Conjuntos',
      descripcion: 'Conjunto deportivo cómodo y elegante, ideal para entrenar con estilo.',
      tallas: ['S', 'M', 'L'],
      colores: ['Rojo', 'Amarillo', 'Rosa', 'Negro', 'Blanco', 'Verde','Vinotinto'],
      img: '/img/productos/conjuntos/conjunto-aria.jpeg',
            fotos: [
        { color: 'Rojo', img: '/img/productos/conjuntos/conjunto-aria.jpeg' },
        { color: 'Amarillo', img: '/img/productos/conjuntos/conjunto-aria-amarillo.jpeg' },
        { color: 'Rosa', img: '/img/productos/conjuntos/conjunto-aria-rosa.jpeg' },
        { color: 'Negro', img: '/img/productos/conjuntos/conjunto-aria-negro.jpeg' },
        { color: 'Blanco', img: '/img/productos/conjuntos/conjunto-aria-blanco.jpeg' },
        { color: 'Verde', img: '/img/productos/conjuntos/conjunto-aria-verde.jpeg' },
        { color: 'Vinotinto', img: '/img/productos/conjuntos/conjunto-aria-vinotinto.jpeg' }
      ],
      destacado: true,
      disponible: true
    },
    {
      id: 2,
      nombre: 'Conjunto luna',
      precio: 70000,
      categoria: 'Conjuntos',
      descripcion: 'Conjunto suave, fresco y con ajuste perfecto.',
      tallas: ['S', 'M', 'L'],
      colores: ['Negro', 'Blanco', 'Amarillo', 'Vinotinto','Rosa','Azul'],
      img: '/img/productos/conjuntos/conjunto-luna.jpeg',
       fotos: [
        { color: 'Blanco', img: '/img/productos/conjuntos/conjunto-luna-blanco.jpeg' },
        { color: 'Amarillo', img: '/img/productos/conjuntos/conjunto-luna-amarillo.jpeg' },
        { color: 'Vinotinto', img: '/img/productos/conjuntos/conjunto-luna-vinotinto.jpeg' },
        { color: 'Rosa', img: '/img/productos/conjuntos/conjunto-luna-rosa.jpeg' },
        { color: 'Azul', img: '/img/productos/conjuntos/conjunto-luna-azul.jpeg' },
       ],
      destacado: true,
      disponible: true
    },
    {
      id: 3,
      nombre: 'Conjunto licra picapiedra',
      precio: 70000,
      categoria: 'Conjuntos',
      descripcion: 'Conjunto suave, fresco y con ajuste perfecto.',
      tallas: ['S', 'M', 'L'],
      colores: ['Amarillo', 'Negro', 'Rosa','Verde'],
      img: '/img/productos/conjuntos/conjunto-picapiedra-rosa.jpeg',
       fotos: [
        { color: 'Amarillo', img: '/img/productos/conjuntos/conjunto-picapiedra-amarillo.jpeg' },
        { color: 'Negro', img: '/img/productos/conjuntos/conjunto-picapiedra-negro.jpeg' },
        { color: 'Verde', img: '/img/productos/conjuntos/conjunto-picapiedra-verde.jpeg' },  
      ],
      destacado: true,
      disponible: true
    },
    {
      id: 4,
      nombre: 'Conjunto Faldas',
      precio: 70000,
      categoria: 'Conjuntos',
      descripcion: 'Conjunto suave, fresco y con ajuste perfecto.',
      tallas: ['S', 'M', 'L'],
      colores: ['Rojo', 'Negro', 'Cafe'],
      img: '/img/productos/conjuntos/conjunto-falda-rojo.jpeg',
       fotos: [
        { color: 'Negro', img: '/img/productos/conjuntos/conjunto-falda-negro.jpeg' },
        { color: 'Cafe', img: '/img/productos/conjuntos/conjunto-falda-cafe.jpeg' },  
      ],
      destacado: true,
      disponible: true
    },
    {
      id: 5,
      nombre: 'Vestido Buso ',
      precio: 70000,
      categoria: 'Vestidos',
      descripcion: 'Vestido de tiro alto que moldea y brinda soporte.',
      tallas: ['S', 'M', 'L',],
      colores: ['Negro', 'Gris', 'Rosa', 'azul pastel'],
      img: '/img/productos/vestidos/vestido-buso-azulpastel.jpeg',
       fotos: [
        { color: 'Negro', img: '/img/productos/vestidos/vestido-buso-negro.jpeg' },
        { color: 'Gris', img: '/img/productos/vestidos/vestido-buso-gris.jpeg' },
        { color: 'Rosa', img: '/img/productos/vestidos/vestido-buso-rosa.jpeg' },
       ],
      destacado: true,
      disponible: true
    },
    {
      id: 6,
      nombre: 'Vestido Picapiedra',
      precio: 70000,
      categoria: 'Vestidos',
      descripcion: 'Vestido cómodo y flexible para moverte libre.',
      tallas: ['S', 'M', 'L'],
      colores: ['Negro', 'Rosa', 'Morado','Azul', 'Blanco', 'Vinotinto'],
      img: '/img/productos/vestidos/vestido-picapiedra-negro.jpeg',
      fotos: [
        {color: 'Rosa',  img: '/img/productos/vestidos/vestido-picapiedra-rosa.jpeg'},
        {color: 'Morado', img: '/img/productos/vestidos/vestido-picapiedra-morado.jpeg'},
        {color: 'Azul', img: '/img/productos/vestidos/vestido-picapiedra-azul.jpeg'},
        {color: 'Blanco', img: '/img/productos/vestidos/vestido-picapiedra-blanco.jpeg'},
        {color: 'Vinotinto', img: '/img/productos/vestidos/vestido-picapiedra-vinotinto.jpeg'}
      ],
      destacado: false,
      disponible: true
    },
    {
      id: 7,
      nombre: 'Vestido Cierre',
      precio: 70000,
      categoria: 'Vestidos',
      descripcion: 'Vestido cómodo y flexible para moverte libre.',
      tallas: ['S', 'M', 'L'],
      colores: ['Cafe', 'Rojo','Azul','Negro'],
      img: '/img/productos/vestidos/vestido-cierre-cafe.jpeg',
      fotos: [
        {color: 'Rojo',  img: '/img/productos/vestidos/vestido-cierre-rojo.jpeg'},
        {color: 'Azul', img: '/img/productos/vestidos/vestido-cierre-azul.jpeg'},
        {color: 'Negro', img: '/img/productos/vestidos/vestido-cierre-negro.jpeg'},
      ],
      destacado: false,
      disponible: true
    },
    {
      id: 8,
      nombre: 'Calentadoras',
      precio: 12000,
      categoria: 'Calentadoras',
      descripcion: 'Medias o calentadoras deportivas.',
      tallas: ['UNICA'],
      colores: ['Amarillas', 'Rosadas', 'Blancas', 'Negras','Moradas','Grises','Beige'],
      img: '/img/productos/calentadoras/calentadoras-moradas.jpeg',
       fotos: [
        {color: 'Amarillas', img: '/img/productos/calentadoras/calentadoras-amarillas.jpeg'},
        {color: 'Rosadas', img: '/img/productos/calentadoras/calentadoras-rosadas.jpeg'},
        {color: 'Blancas', img: '/img/productos/calentadoras/calentadoras-blancas.jpeg'},
        {color: 'Negras', img: '/img/productos/calentadoras/calentadoras-negras.jpeg'},
        {color: 'Grises', img: '/img/productos/calentadoras/calentadoras-grises.jpeg'},
        {color: 'Beige', img: '/img/productos/calentadoras/calentadoras-beige.jpeg'}
       ],
      destacado: true,
      disponible: true
    },
    
    {
      id: 9,
      nombre: 'Camiseta Flow',
      precio: 69900,
      categoria: 'Camisetas',
      descripcion: 'Camiseta fresca y ligera para entrenar o diario.',
      tallas: ['S', 'M', 'L', 'XL'],
      colores: ['Blanco', 'Negro'],
      img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600',
      destacado: false,
      disponible: true
    }
  ]);

  obtenerPorId(id: number) {
    return this.productos().find(p => p.id === id);
  }
  
  formatoPrecio(precio: number) {
    return '$' + precio.toLocaleString('es-CO');
  }
}