import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { RegisterClientUseCase } from '../../../use-cases/register-client.use-case';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import {
  dniValidator,
  phoneValidator,
  minAgeValidator,
  passwordMatchValidator,
} from '../../../../../shared/validators/custom-validators';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, AlertMessageComponent],
  styles: [`
    .form-row { display: flex; gap: 16px; }
    .form-row .form-group { flex: 1; }
    @media(max-width:480px) { .form-row { flex-direction: column; } }
  `],
  template: `
    <div class="auth-layout">
      <div class="auth-card" style="max-width:520px">
        <div class="auth-logo">
          <h1>Crear cuenta</h1>
          <p>Regístrate como cliente en Gastropolis</p>
        </div>

        <app-alert-message [message]="errorMessage" type="error" />
        <app-alert-message [message]="successMessage" type="success" />

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Nombre</label>
              <input type="text" class="form-control" [class.is-invalid]="isInvalid('name')"
                formControlName="name" placeholder="Juan" />
              <span *ngIf="isInvalid('name')" class="invalid-feedback">Campo requerido.</span>
            </div>
            <div class="form-group">
              <label class="form-label">Apellido</label>
              <input type="text" class="form-control" [class.is-invalid]="isInvalid('lastName')"
                formControlName="lastName" placeholder="Pérez" />
              <span *ngIf="isInvalid('lastName')" class="invalid-feedback">Campo requerido.</span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">DNI</label>
              <input type="text" class="form-control" [class.is-invalid]="isInvalid('dni')"
                formControlName="dni" placeholder="12345678" />
              <span *ngIf="isInvalid('dni')" class="invalid-feedback">
                <ng-container *ngIf="registerForm.get('dni')?.errors?.['required']">Campo requerido.</ng-container>
                <ng-container *ngIf="registerForm.get('dni')?.errors?.['dniInvalid']">Solo dígitos numéricos.</ng-container>
              </span>
            </div>
            <div class="form-group">
              <label class="form-label">Teléfono</label>
              <input type="text" class="form-control" [class.is-invalid]="isInvalid('phone')"
                formControlName="phone" placeholder="+573001234567" />
              <span *ngIf="isInvalid('phone')" class="invalid-feedback">
                <ng-container *ngIf="registerForm.get('phone')?.errors?.['required']">Campo requerido.</ng-container>
                <ng-container *ngIf="registerForm.get('phone')?.errors?.['phoneInvalid']">Formato inválido (+dígitos, máx 13 chars).</ng-container>
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Fecha de nacimiento</label>
            <input type="date" class="form-control" [class.is-invalid]="isInvalid('birthDate')"
              formControlName="birthDate" />
            <span *ngIf="isInvalid('birthDate')" class="invalid-feedback">
              <ng-container *ngIf="registerForm.get('birthDate')?.errors?.['required']">Campo requerido.</ng-container>
              <ng-container *ngIf="registerForm.get('birthDate')?.errors?.['minAge']">Debes tener al menos 18 años.</ng-container>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label">Correo electrónico</label>
            <input type="email" class="form-control" [class.is-invalid]="isInvalid('email')"
              formControlName="email" placeholder="correo@ejemplo.com" autocomplete="email" />
            <span *ngIf="isInvalid('email')" class="invalid-feedback">Ingresa un correo válido.</span>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Contraseña</label>
              <input type="password" class="form-control" [class.is-invalid]="isInvalid('password')"
                formControlName="password" placeholder="••••••" autocomplete="new-password" />
              <span *ngIf="isInvalid('password')" class="invalid-feedback">
                <ng-container *ngIf="registerForm.get('password')?.errors?.['required']">Campo requerido.</ng-container>
                <ng-container *ngIf="registerForm.get('password')?.errors?.['minlength']">Mínimo 6 caracteres.</ng-container>
              </span>
            </div>
            <div class="form-group">
              <label class="form-label">Confirmar contraseña</label>
              <input type="password" class="form-control" [class.is-invalid]="isInvalid('confirmPassword')"
                formControlName="confirmPassword" placeholder="••••••" />
              <span *ngIf="isInvalid('confirmPassword')" class="invalid-feedback">Las contraseñas no coinciden.</span>
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-full" [disabled]="loading">
            <span *ngIf="loading" class="spinner" style="width:16px;height:16px;border-width:2px"></span>
            {{ loading ? 'Registrando...' : 'Crear cuenta' }}
          </button>
        </form>

        <div class="auth-footer">
          ¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a>
        </div>
      </div>
    </div>
  `,
})
export class RegisterPage {
  registerForm: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private registerUseCase: RegisterClientUseCase,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      lastName: ['', Validators.required],
      dni: ['', [Validators.required, dniValidator()]],
      phone: ['', [Validators.required, phoneValidator(), Validators.maxLength(13)]],
      birthDate: ['', [Validators.required, minAgeValidator(18)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, passwordMatchValidator('password')]],
    });

    // Re-validate confirmPassword when password changes
    this.registerForm.get('password')?.valueChanges.subscribe(() => {
      this.registerForm.get('confirmPassword')?.updateValueAndValidity();
    });
  }

  isInvalid(field: string): boolean {
    const control = this.registerForm.get(field);
    return !!(control?.invalid && control?.touched);
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const { name, lastName, dni, phone, birthDate, email, password } =
      this.registerForm.value;

    this.registerUseCase
      .execute({ name, lastName, dni, phone, email, password, birthDate: new Date(birthDate) })
      .subscribe({
        next: () => {
          this.loading = false;
          this.successMessage = 'Cuenta creada exitosamente. Redirigiendo al login...';
          setTimeout(() => this.router.navigate(['/login']), 1500);
        },
        error: (err: Error) => {
          this.loading = false;
          this.errorMessage = err.message;
        },
      });
  }
}
