import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../services/producto.service';
import { Producto } from '../../../models/producto';

@Component({
  selector: 'app-formulario-producto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-producto.html',
  styleUrl: './formulario-producto.scss'
})
export class FormularioProducto {

  producto: Producto = {
    codigo: '',
    nombre: '',
    descripcion: '',
    precio: 0,
    cantidad: 0,
    estado: 'Disponible'
  };

  constructor(private productoService: ProductoService) {}

  guardarProducto() {
    this.productoService.guardar(this.producto).subscribe({
      next: (data) => {
        alert('Producto guardado correctamente');
        console.log(data);

        this.producto = {
          codigo: '',
          nombre: '',
          descripcion: '',
          precio: 0,
          cantidad: 0,
          estado: 'Disponible'
        };
      },
      error: (error) => {
        console.error(error);
        alert('Error al guardar producto');
      }
    });
  }
}