import { Routes } from '@angular/router';
import { ListaProductos } from './features/productos/lista-productos/lista-productos';
import { FormularioProducto } from './features/productos/formulario-producto/formulario-producto';

export const routes: Routes = [
  {
    path: '',
    component: ListaProductos
  },
  {
    path: 'nuevo',
    component: FormularioProducto
  }
];