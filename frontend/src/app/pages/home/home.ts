import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Productos } from '../../services/productos';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  categorias = [
  { nombre: 'Leggings', icono: '👖', img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600' },
  { nombre: 'Tops', icono: '🎽', img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600' },
  { nombre: 'Conjuntos', icono: '✨', img: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600' },
  { nombre: 'Shorts', icono: '🩳', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600' },
  { nombre: 'Camisetas', icono: '👕', img: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=600' },
];

private productosService = inject(Productos);

novedades = computed(() =>
  this.productosService.productos().filter(p => p.destacado)
);

formatoPrecio(precio: number) {
  return this.productosService.formatoPrecio(precio);
}
}