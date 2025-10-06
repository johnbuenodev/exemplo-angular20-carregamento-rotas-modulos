import { Routes } from '@angular/router';
import { ListaProdutos } from './pages/lista-produtos/lista-produtos';
import { Produtos } from './pages/produtos/produtos';

export const PRODUTOS_ROUTES: Routes = [
  {
    path: '',
    component: Produtos,
    children: [
      {
        path: 'lista-produtos',
        component: ListaProdutos
      }
    ]
  }
];