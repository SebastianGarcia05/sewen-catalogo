import { Component, signal, computed, inject } from '@angular/core';
import { Productos } from '../../services/productos';
import { linkWhatsapp } from '../../config/tienda';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-catalogo',
  imports: [RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class Catalogo {
  private productosService = inject(Productos);

  categorias = ['Todo', 'Calentadoras', 'Vestidos', 'Conjuntos'];
  categoriaActiva = signal('Todo');

  private route = inject(ActivatedRoute);

constructor() {
  const categoria = this.route.snapshot.queryParamMap.get('categoria');
  if (categoria && this.categorias.includes(categoria)) {
    this.categoriaActiva.set(categoria);
  }
}

  productosFiltrados = computed(() => {
    const todos = this.productosService.productos();
    if (this.categoriaActiva() === 'Todo') return todos;
    return todos.filter(p => p.categoria === this.categoriaActiva());
  });

  formatoPrecio(precio: number) {
    return this.productosService.formatoPrecio(precio);
  }

  linkPedido(nombre: string) {
    return linkWhatsapp(`Hola SEWEN.MZL, quiero el ${nombre}`);
  }
}