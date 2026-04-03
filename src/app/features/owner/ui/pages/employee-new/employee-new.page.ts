import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { CreateEmployeeUseCase } from '../../../use-cases/create-employee.use-case';
import {
  dniValidator,
  phoneValidator,
  passwordMatchValidator,
} from '../../../../../shared/validators/custom-validators';

@Component({
  selector: 'app-employee-new-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, SidebarComponent, AlertMessageComponent],
  styles: [`.form-row { display: flex; gap: 16px; } .form-row .form-group { flex: 1; }`],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Crear Empleado</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Nuevo Empleado</h2>
            <a routerLink="/owner/dashboard" class="btn btn-ghost btn-sm">← Volver</a>
          </div>

          <div class="card" style="max-width:600px">
            <app-alert-message [message]="errorMessage" type="error" />
            <app-alert-message [message]="successMessage" type="success" />

            <form [formGroup]="form" (ngSubmit)="onSubmit()">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Nombre</label>
                  <input type="text" class="form-control" [class.is-invalid]="isInvalid('name')"
                    formControlName="name" />
                  <span *ngIf="isInvalid('name')" class="invalid-feedback">Campo requerido.</span>
                </div>
                <div class="form-group">
                  <label class="form-label">Apellido</label>
                  <input type="text" class="form-control" [class.is-invalid]="isInvalid('lastName')"
                    formControlName="lastName" />
                  <span *ngIf="isInvalid('lastName')" class="invalid-feedback">Campo requerido.</span>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">DNI</label>
                  <input type="text" class="form-control" [class.is-invalid]="isInvalid('dni')"
                    formControlName="dni" />
                  <span *ngIf="isInvalid('dni')" class="invalid-feedback">
                    <ng-container *ngIf="form.get('dni')?.errors?.['required']">Campo requerido.</ng-container>
                    <ng-container *ngIf="form.get('dni')?.errors?.['dniInvalid']">Solo dígitos numéricos.</ng-container>
                  </span>
                </div>
                <div class="form-group">
                  <label class="form-label">Teléfono</label>
                  <input type="text" class="form-control" [class.is-invalid]="isInvalid('phone')"
                    formControlName="phone" />
                  <span *ngIf="isInvalid('phone')" class="invalid-feedback">
                    <ng-container *ngIf="form.get('phone')?.errors?.['required']">Campo requerido.</ng-container>
                    <ng-container *ngIf="form.get('phone')?.errors?.['phoneInvalid']">Formato inválido (+dígitos, máx 13).</ng-container>
                  </span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Fecha de nacimiento</label>
                <input type="date" class="form-control" [class.is-invalid]="isInvalid('birthDate')"
                  formControlName="birthDate" />
                <span *ngIf="isInvalid('birthDate')" class="invalid-feedback">Campo requerido.</span>
              </div>

              <div class="form-group">
                <label class="form-label">Correo electrónico</label>
                <input type="email" class="form-control" [class.is-invalid]="isInvalid('email')"
                  formControlName="email" />
                <span *ngIf="isInvalid('email')" class="invalid-feedback">Ingresa un correo válido.</span>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Contraseña</label>
                  <input type="password" class="form-control" [class.is-invalid]="isInvalid('password')"
                    formControlName="password" />
                  <span *ngIf="isInvalid('password')" class="invalid-feedback">Mínimo 6 caracteres.</span>
                </div>
                <div class="form-group">
                  <label class="form-label">Confirmar contraseña</label>
                  <input type="password" class="form-control" [class.is-invalid]="isInvalid('confirmPassword')"
                    formControlName="confirmPassword" />
                  <span *ngIf="isInvalid('confirmPassword')" class="invalid-feedback">Las contraseñas no coinciden.</span>
                </div>
              </div>

              <div style="display:flex;gap:12px;justify-content:flex-end">
                <a routerLink="/owner/dashboard" class="btn btn-ghost">Cancelar</a>
                <button type="submit" class="btn btn-primary" [disabled]="loading">
                  <span *ngIf="loading" class="spinner" style="width:16px;height:16px;border-width:2px"></span>
                  {{ loading ? 'Creando...' : 'Crear Empleado' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class EmployeeNewPage {
  form: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private createEmployeeUseCase: CreateEmployeeUseCase
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      lastName: ['', Validators.required],
      dni: ['', [Validators.required, dniValidator()]],
      phone: ['', [Validators.required, phoneValidator(), Validators.maxLength(13)]],
      birthDate: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, passwordMatchValidator('password')]],
    });

    this.form.get('password')?.valueChanges.subscribe(() => {
      this.form.get('confirmPassword')?.updateValueAndValidity();
    });
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control?.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const { name, lastName, dni, phone, birthDate, email, password } = this.form.value;

    this.createEmployeeUseCase
      .execute({ name, lastName, dni, phone, email, password, birthDate: new Date(birthDate) })
      .subscribe({
        next: () => {
          this.loading = false;
          this.successMessage = 'Empleado creado exitosamente.';
          this.form.reset();
        },
        error: (err: Error) => {
          this.loading = false;
          this.errorMessage = err.message;
        },
      });
  }
}
