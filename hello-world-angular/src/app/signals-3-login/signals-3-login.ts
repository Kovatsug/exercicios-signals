import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signals-3-login',
  styleUrl: './signals-3-login.css',
  templateUrl: './signals-3-login.html',
})
export class Signals3Login {
  // Credenciais fixas apenas para este exercício
  private readonly usuarioCorreto = 'admin';
  private readonly senhaCorreta = '123456';

  logado = signal(false);
  erroCredenciais = signal(false);

  usuario = signal('');
  senha = signal('');

  mensagem() {
    return this.logado() ? 'O usuário está logado' : 'O usuário não está logado';
  }

  fazerLogin(event: SubmitEvent) {
    event.preventDefault();

    const u = this.usuario().trim();
    const s = this.senha();

    if (u === this.usuarioCorreto && s === this.senhaCorreta) {
      this.logado.set(true);
      this.erroCredenciais.set(false);
    } else {
      this.logado.set(false);
      this.erroCredenciais.set(true);
    }
  }
}
