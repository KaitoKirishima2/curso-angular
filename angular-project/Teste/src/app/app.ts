import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DecimalPipe } from '@angular/common';

interface Produto {
  nome: string;
  preco: number;
  ano: number;
}

@Component({
  imports: [DecimalPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  buttonText = signal('Clique aqui');
  nome='Kaito';
  mensagem="Olá, seja bem-vindo ao meu site!";
  produtos: Produto[] = [
    { nome: 'Produto 1', preco: 100 ,ano:2022},
    { nome: 'Produto 2', preco: 200 ,ano:2023}
  ];
  protected readonly title = signal('Teste');
}
