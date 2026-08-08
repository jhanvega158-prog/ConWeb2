import { Routes } from '@angular/router';
import { Contacto } from './contacto/contacto';
import { Inicio } from './inicio/inicio';
import { Nosotros } from './nosotros/nosotros';
import { Productos } from './productos/productos';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio | VES' },
  { path: 'nosotros', component: Nosotros, title: 'Nosotros | VES' },
  { path: 'productos', component: Productos, title: 'Productos | VES' },
  { path: 'contacto', component: Contacto, title: 'Contacto | VES' },
  { path: '**', redirectTo: '' },
];
