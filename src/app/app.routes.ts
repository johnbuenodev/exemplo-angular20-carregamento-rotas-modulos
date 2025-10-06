import { Routes } from '@angular/router';
import { Home } from './home/home/home';


export const routes: Routes = [
  {
    path: 'home',
    component: Home
  },
  {
    path: 'produtos',
    loadChildren: () =>
      import('./produtos/produtos-routes').then(m => m.PRODUTOS_ROUTES)
  },
  {
    path: 'vendas',
    loadChildren: () =>
      import('./vendas/vendas-routes').then(m => m.VENDAS_ROUTES)
  },
  {
    path: 'compras',
    loadChildren: () =>
      import('./compras/compras-routes').then(m => m.COMPRAS_ROUTES)
  },
  {
    path: 'logistica',
    loadChildren: () =>
      import('./logistica/logistica-routes').then(m => m.LOGISTICA_ROUTES)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
