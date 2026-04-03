import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { CreateRestaurantUseCase } from '../../../use-cases/create-restaurant.use-case';
import {
  phoneValidator,
  notOnlyNumericValidator,
} from '../../../../../shared/validators/custom-validators';

@Component({
  selector: 'app-restaurant-new-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, SidebarComponent, AlertMessageComponent],
  styles: [`.form-row { display: flex; gap: 16px; } .form-row .form-group { flex: 1; }`],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Crear Restaurante</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Nuevo Restaurante</h2>
            <a routerLink="/admin/dashboard" class="btn btn-ghost btn-sm">← Volver</a>
          </div>

          <div class="card" style="max-width:600px">
            <app-alert-message [message]="errorMessage" type="error" />
            <app-alert-message [message]="successMessage" type="success" />

            <form [formGroup]="form" (ngSubmit)="onSubmit()">
              <div class="form-group">
                <label class="form-label">Nombre del restaurante</label>
                <input type="text" class="form-control" [class.is-invalid]="isInvalid('name')"
                  formControlName="name" placeholder="La Trattoria" />
                <span *ngIf="isInvalid('name')" class="invalid-feedback">
                  <ng-container *ngIf="form.get('name')?.errors?.['required']">Campo requerido.</ng-container>
                  <ng-container *ngIf="form.get('name')?.errors?.['onlyNumeric']">El nombre no puede ser únicamente numérico.</ng-container>
                </span>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">NIT</label>
                  <input type="text" class="form-control" [class.is-invalid]="isInvalid('nit')"
                    formControlName="nit" placeholder="900123456" />
                  <span *ngIf="isInvalid('nit')" class="invalid-feedback">
                    <ng-container *ngIf="form.get('nit')?.errors?.['required']">Campo requerido.</ng-container>
                    <ng-container *ngIf="form.get('nit')?.errors?.['pattern']">El NIT debe ser solo numérico.</ng-container>
                  </span>
                </div>
                <div class="form-group">
                  <label class="form-label">Teléfono</label>
                  <input type="text" class="form-control" [class.is-invalid]="isInvalid('phone')"
                    formControlName="phone" placeholder="+573001234567" />
                  <span *ngIf="isInvalid('phone')" class="invalid-feedback">
                    <ng-container *ngIf="form.get('phone')?.errors?.['required']">Campo requerido.</ng-container>
                    <ng-container *ngIf="form.get('phone')?.errors?.['phoneInvalid']">Formato inválido.</ng-container>
                  </span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Dirección</label>
                <input type="text" class="form-control" [class.is-invalid]="isInvalid('address')"
                  formControlName="address" placeholder="Calle 123 # 45-67" />
                <span *ngIf="isInvalid('address')" class="invalid-feedback">Campo requerido.</span>
              </div>

              <div class="form-group">
                <label class="form-label">URL del Logo</label>
                <input type="url" class="form-control" [class.is-invalid]="isInvalid('logoUrl')"
                  formControlName="logoUrl" placeholder="https://ejemplo.com/logo.png" />
                <span *ngIf="isInvalid('logoUrl')" class="invalid-feedback">Campo requerido.</span>
              </div>

              <div class="form-group">
                <label class="form-label">DNI del Propietario</label>
                <input type="text" class="form-control" [class.is-invalid]="isInvalid('ownerDni')"
                  formControlName="ownerDni" placeholder="1234567890" />
                <span *ngIf="isInvalid('ownerDni')" class="invalid-feedback">
                  <ng-container *ngIf="form.get('ownerDni')?.errors?.['required']">Campo requerido.</ng-container>
                  <ng-container *ngIf="form.get('ownerDni')?.errors?.['pattern']">El DNI debe ser solo numérico.</ng-container>
                </span>
              </div>

              <div style="display:flex;gap:12px;justify-content:flex-end">
                <a routerLink="/admin/dashboard" class="btn btn-ghost">Cancelar</a>
                <button type="submit" class="btn btn-primary" [disabled]="loading">
                  <span *ngIf="loading" class="spinner" style="width:16px;height:16px;border-width:2px"></span>
                  {{ loading ? 'Creando...' : 'Crear Restaurante' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class RestaurantNewPage {
  form: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private createRestaurantUseCase: CreateRestaurantUseCase
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, notOnlyNumericValidator()]],
      nit: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      address: ['', Validators.required],
      phone: ['', [Validators.required, phoneValidator(), Validators.maxLength(13)]],
      logoUrl: ['', Validators.required],
      ownerDni: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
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

    const { name, nit, address, phone, logoUrl, ownerDni } = this.form.value;

    this.createRestaurantUseCase
      .execute({ name, nit, address, phone, logoUrl, ownerDni })
      .subscribe({
        next: (restaurant) => {
          this.loading = false;
          this.successMessage = `Restaurante "${restaurant.name}" creado exitosamente.`;
          this.form.reset();
        },
        error: (err: Error) => {
          this.loading = false;
          this.errorMessage = err.message;
        },
      });
  }
}
