import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Catalogo } from './pages/catalogo/catalogo';
import { Producto } from './pages/producto/producto';
import { Nosotros } from './pages/nosotros/nosotros';
import { Contacto } from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'catalogo', component: Catalogo },
  { path: 'producto/:id', component: Producto },
  { path: 'nosotros', component: Nosotros },
  { path: 'contacto', component: Contacto },
  { path: '**', redirectTo: '' }
];