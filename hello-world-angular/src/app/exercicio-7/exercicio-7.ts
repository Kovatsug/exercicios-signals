import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-exercicio-7',
  styleUrl: './exercicio-7.css',
  templateUrl: './exercicio-7.html',
})
export class Exercicio7 {
  // Único estado: true = logado
  logado = signal(false);

  // Textos derivados do estado (recalculam sozinhos)
  frase = computed(() => (this.logado() ? 'logado' : 'deslogado'));
  textoBotao = computed(() => (this.logado() ? 'Deslogar' : 'Logar'));

  alternarLogin() {
    this.logado.update((valor) => !valor);
  }
}
