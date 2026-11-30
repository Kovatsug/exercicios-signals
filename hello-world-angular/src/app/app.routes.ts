import { Routes } from '@angular/router';
import { OiTurma } from './oi-turma/oi-turma';
import { ExemploObjeto } from './exemplo-objeto/exemplo-objeto';
import { PaginaNaoEncontrada } from './components/pagina-nao-encontrada/pagina-nao-encontrada';
import { FuncionalidadesAngular } from './funcionalidades-angular/funcionalidades-angular';
import { Exercicio6 } from './exercicio-6/exercicio-6';
import { ExemploForm } from './exemplo-form/exemplo-form';
import { Exercicio7 } from './exercicio-7/exercicio-7';
import { Exercicio8 } from './exercicio-8/exercicio-8';
import { Exercicio9 } from './exercicio-9/exercicio-9';
import { Signals2Usuarios } from './signals-2-usuarios/signals-2-usuarios';
import { Signals3Login } from './signals-3-login/signals-3-login';
import { Signals4Alunos } from './signals-4-alunos/signals-4-alunos';

export const routes: Routes = [

    { path: 'oi-turma', component: OiTurma },
    { path: 'skate', component: ExemploObjeto },
    { path: 'funcionalidades-angular', component: FuncionalidadesAngular },
    { path: 'ex-6', component: Exercicio6 },
    { path: 'aluno-form', component: ExemploForm },
    { path: 'ex-7', component: Exercicio7 },
    { path: 'ex-8', component: Exercicio8 },
    { path: 'ex-9', component: Exercicio9 },
    { path: 'signals-2', component: Signals2Usuarios },
    { path: 'signals-3', component: Signals3Login },
    { path: 'signals-4', component: Signals4Alunos },
    { path: '', redirectTo: 'oi-turma', pathMatch: 'full' },
    { path: '**', component: PaginaNaoEncontrada }

];
