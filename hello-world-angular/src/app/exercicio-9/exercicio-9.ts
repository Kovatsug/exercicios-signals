import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-exercicio-9',
  imports: [],
  templateUrl: './exercicio-9.html',
  styleUrl: './exercicio-9.css',
})
export class Exercicio9 {
  nome = signal('');
  nomes = signal<string[]>([]);

  adicionar() {
    const novo = this.nome().trim();
    if (novo === '') {
      return; // não cadastra nome vazio
    }
    // Com signals, cria-se um array novo (não use push)
    this.nomes.update((lista) => [...lista, novo]);
    this.nome.set('');
  }
}
