import { Routes } from '@angular/router';
import { TiposProducto } from './components/tipos-producto/tipos-producto';
import { Productos } from './components/productos/productos';

export const routes: Routes = [
  { path: '', redirectTo: '/tipos-producto', pathMatch: 'full' },
  { path: 'tipos-producto', component: TiposProducto },
  { path: 'productos', component: Productos }
];
