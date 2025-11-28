import { Routes } from '@angular/router';
import { LoginComponent } from './tela-inicial/login/login.component';
import { CadastroComponent } from './tela-inicial/cadastro/cadastro.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // Página inicial
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'home', component: HomeComponent },
];
