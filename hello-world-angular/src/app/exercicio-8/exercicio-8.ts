import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-exercicio-8',
  imports: [],
  templateUrl: './exercicio-8.html',
  styleUrl: './exercicio-8.css',
})
export class Exercicio8 {
  url = signal('');
  erro = signal(false);

  // Ao digitar, limpa o erro da URL anterior
  mudouUrl() {
    this.erro.set(false);
  }

  imagemFalhou() {
    this.erro.set(true);
  }
}
