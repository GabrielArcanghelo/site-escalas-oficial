import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../servicos/auth.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css'],
})
export class CadastroComponent {
  cadastroForm: FormGroup;
  erroMsg: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.cadastroForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      nome: ['', Validators.required],
      telefone: ['', Validators.required],
      funcao: ['', Validators.required],
      senha: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  cadastro() {
    if (this.cadastroForm.invalid) {
      this.erroMsg = 'Preencha todos os campos corretamente.';
      return;
    }

    const { email, senha } = this.cadastroForm.value;

    this.authService
      .cadastro(email, senha)
      .then(() => {
        alert('Cadastro realizado com sucesso!');
        this.router.navigate(['/login']);
      })
      .catch((err) => {
        this.erroMsg = err.message;
        alert('Erro no cadastro: ' + err.message);
      });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
