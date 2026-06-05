import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Producto } from '../../../models/producto';
import { ProductoService } from '../../../services/producto.service';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.scss'
})
export class ListaProductos implements OnInit {

  productos: Producto[] = [];

  productoEditando: Producto | null = null;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
  this.productoService.listar().subscribe({
    next: (data) => {
      console.log('Productos recibidos:', data);
      this.productos = data;
    },
    error: (error) => {
      console.error('Error al cargar productos:', error);
    }
  });
}


eliminarProducto(id: number): void {

  if (confirm('¿Desea eliminar este producto?')) {

    this.productoService.eliminar(id).subscribe({
      next: () => {
        alert('Producto eliminado correctamente');
        this.cargarProductos();
      },
      error: (error) => {
        console.error(error);
        alert('Error al eliminar producto');
      }
    });
  }
}

editarProducto(producto: Producto): void {
  this.productoEditando = { ...producto };
}


actualizarProducto(): void {

  if (!this.productoEditando?.id) return;

  this.productoService.actualizar(
    this.productoEditando.id,
    this.productoEditando
  ).subscribe({
    next: () => {
      alert('Producto actualizado correctamente');
      this.productoEditando = null;
      this.cargarProductos();
    },
    error: (error) => {
      console.error(error);
      alert('Error al actualizar');
    }
  });
}
}