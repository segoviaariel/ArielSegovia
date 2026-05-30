import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products'
  },
  {
    path: 'products',
    loadComponent: () => import('./features/productos/pages/product-list/product-list-page.component')
      .then(component => component.ProductListPageComponent)
  },
  {
    path: 'products/new',
    loadComponent: () => import('./features/productos/pages/product-form/product-form-page.component')
      .then(component => component.ProductFormPageComponent)
  },
  {
    path: 'products/:id/edit',
    loadComponent: () => import('./features/productos/pages/product-form/product-form-page.component')
      .then(component => component.ProductFormPageComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
