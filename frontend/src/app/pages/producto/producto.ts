import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Productos, Producto as ProductoModel } from '../../services/productos';
import { linkWhatsapp } from '../../config/tienda';

@Component({
  selector: 'app-producto',
  imports: [RouterLink],
  templateUrl: './producto.html',
  styleUrl: './producto.css'
})
export class Producto {
  private route = inject(ActivatedRoute);
  private productosService = inject(Productos);

  producto: ProductoModel | undefined;

  tallaSeleccionada = signal('');
  colorSeleccionado = signal('');

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.producto = this.productosService.obtenerPorId(id);

    if (this.producto) {
      this.tallaSeleccionada.set(this.producto.tallas[0]);
      this.colorSeleccionado.set(this.producto.colores[0]);
    }
    
  }
      colorHex(nombre: string) {
    const n = nombre.toLowerCase();
    if (n.includes('azul pastel') || n.includes('celeste')) return '#7ec8e3';
    if (n.includes('negr')) return '#1a1a1a';
    if (n.includes('blanc')) return '#ffffff';
    if (n.includes('amarill')) return '#f5d90a';
    if (n.includes('rosad') || n.includes('rosa')) return '#f2a7c3';
    if (n.includes('vinotinto')) return '#6d1a2d';
    if (n.includes('rojo')) return '#c62828';
    if (n.includes('azul')) return '#3b6ea5';
    if (n.includes('morad')) return '#8e6cc8';
    if (n.includes('lila')) return '#c3a6e0';
    if (n.includes('gris')) return '#9e9e9e';
    if (n.includes('verde')) return '#4e7a51';
    if (n.includes('beige')) return '#d9c3a5';
    if (n.includes('caf')) return '#7b4b2a';
    if (n.includes('naranj')) return '#e8833a';
    if (n.includes('fucsia')) return '#d63384';
    if (n.includes('turquesa')) return '#40c4b8';
    return '#cccccc';
  }


  fotoActual() {
  if (!this.producto) return '';
  const foto = this.producto.fotos?.find(f => f.color === this.colorSeleccionado());
  return foto ? foto.img : this.producto.img;
}

  formatoPrecio(precio: number) {
    return this.productosService.formatoPrecio(precio);
  }

    linkPedido() {
    if (!this.producto) return '#';
    const url = `${window.location.origin}/producto/${this.producto.id}`;
    const mensaje = `Hola SEWEN.MZL, quiero pedir:\n\n${this.producto.nombre.trim()}\nTalla: ${this.tallaSeleccionada()}\nColor: ${this.colorSeleccionado()}\nPrecio: ${this.formatoPrecio(this.producto.precio)}\n\n${url}`;
    return linkWhatsapp(mensaje);
  }
}