import { Component, signal } from '@angular/core';
import { Usuario } from './usuario';

@Component({
  imports: [],
  selector: 'app-signals-2-usuarios',
  styleUrl: './signals-2-usuarios.css',
  templateUrl: './signals-2-usuarios.html',
})
export class Signals2Usuarios {
  usuarios = signal<Usuario[]>([
    { id: 1, nome: 'Ana', idade: 25 },
    { id: 2, nome: 'Bruno', idade: 30 },
    { id: 3, nome: 'Carla', idade: 22 },
  ]);
}
