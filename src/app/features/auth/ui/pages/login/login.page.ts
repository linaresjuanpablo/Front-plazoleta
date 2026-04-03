import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LoginUseCase } from '../../../use-cases/login.use-case';
import { TokenService } from '../../../../../core/services/token.service';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, AlertMessageComponent],
  styles: [`
    .form-row { display: flex; gap: 16px; }
    .form-row .form-group { flex: 1; }
  `],
  template: `
    <div class="auth-layout">
      <div class="auth-card">
        <div class="auth-logo">
          <h1>Gastropolis</h1>
          <p>Plataforma de gestión gastronómica</p>
        </div>

        <app-alert-message [message]="errorMessage" type="error" />

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label class="form-label">Correo electrónico</label>
            <input
              type="email"
              class="form-control"
              [class.is-invalid]="isInvalid('email')"
              formControlName="email"
              placeholder="correo@ejemplo.com"
              autocomplete="email"
            />
            <span *ngIf="isInvalid('email')" class="invalid-feedback">
              Ingresa un correo válido.
            </span>
          </div>

          <div class="form-group">
            <label class="form-label">Contraseña</label>
            <input
              type="password"
              class="form-control"
              [class.is-invalid]="isInvalid('password')"
              formControlName="password"
              placeholder="••••••••"
              autocomplete="current-password"
            />
            <span *ngIf="isInvalid('password')" class="invalid-feedback">
              La contraseña debe tener al menos 6 caracteres.
            </span>
          </div>

          <button
            type="submit"
            class="btn btn-primary btn-full"
            [disabled]="loading"
          >
            <span *ngIf="loading" class="spinner" style="width:16px;height:16px;border-width:2px"></span>
            {{ loading ? 'Iniciando sesión...' : 'Iniciar sesión' }}
          </button>
        </form>

        <div class="auth-footer">
          ¿No tienes cuenta?
          <a routerLink="/register">Regístrate como cliente</a>
        </div>
      </div>
    </div>
  `,
})
export class LoginPage {
  loginForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private loginUseCase: LoginUseCase,
    private tokenService: TokenService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  isInvalid(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control?.invalid && control?.touched);
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const { email, password } = this.loginForm.value;

    this.loginUseCase.execute({ email, password }).subscribe({
      next: () => {
        this.loading = false;
        const role = this.tokenService.getRole();
        switch (role) {
          case 'ADMINISTRADOR':
            this.router.navigate(['/admin/dashboard']);
            break;
          case 'PROPIETARIO':
            this.router.navigate(['/owner/dashboard']);
            break;
          case 'EMPLEADO':
            this.router.navigate(['/employee/orders']);
            break;
          case 'CLIENTE':
            this.router.navigate(['/client/restaurants']);
            break;
          default:
            this.router.navigate(['/login']);
        }
      },
      error: (err: Error) => {
        this.loading = false;
        this.errorMessage = err.message;
      },
    });
  }
}
