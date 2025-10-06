import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-produtos',
  imports: [CommonModule, RouterModule, RouterOutlet], 
  templateUrl: './produtos.html',
  styleUrl: './produtos.scss'
})
export class Produtos {

  constructor
    (private router: Router) {
  }

  pageListaProdutos() {
    this.router.navigate(['/produtos/lista-produtos']);
  }
}


//chamar de dentro de outro modulo - this.router.navigate(['/produtos/lista-produtos']);