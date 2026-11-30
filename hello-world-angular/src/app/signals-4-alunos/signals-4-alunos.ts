import { Component, signal } from '@angular/core';
import { Aluno } from './aluno';

@Component({
  imports: [],
  selector: 'app-signals-4-alunos',
  styleUrl: './signals-4-alunos.css',
  templateUrl: './signals-4-alunos.html',
})
export class Signals4Alunos {
  nome = signal('');
  media = signal<string | null>(null);
  alunos = signal<Aluno[]>([]);
  erro = signal('');

  cadastrar() {
    this.erro.set('');

    const n = this.nome().trim();
    let mStr = this.media();

    if (n === '') {
      this.erro.set('Informe o nome do aluno.');
      return;
    }

    // media 0 é válida: compara explicitamente com null e '', não usa "if (!media)"
    if (mStr === null || mStr.trim() === '') {
      this.erro.set('Informe a média final.');
      return;
    }

    // aceita vírgula como separador decimal
    mStr = mStr.trim().replace(',', '.');

    const m = Number(mStr);

    if (isNaN(m) || m < 0 || m > 10) {
      this.erro.set('A média deve estar entre 0 e 10.');
      return;
    }

    this.alunos.update((lista) => [...lista, { nome: n, media: m }]);
    this.nome.set('');
    this.media.set(null);
  }

  status(media: number) {
    return media >= 7 ? 'Aprovado' : 'Reprovado';
  }
}
