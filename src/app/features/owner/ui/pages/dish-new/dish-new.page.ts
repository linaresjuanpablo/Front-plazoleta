import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { CreateDishUseCase } from '../../../use-cases/create-dish.use-case';
import { positiveIntegerValidator } from '../../../../../shared/validators/custom-validators';

@Component({
  selector: 'app-dish-new-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, SidebarComponent, AlertMessageComponent],
  styles: [`.form-row { display: flex; gap: 16px; } .form-row .form-group { flex: 1; }`],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Crear Plato</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Nuevo Plato</h2>
            <a routerLink="/owner/dishes" class="btn btn-ghost btn-sm">← Volver</a>
          </div>

          <div class="card" style="max-width:600px">
            <app-alert-message [message]="errorMessage" type="error" />
            <app-alert-message [message]="successMessage" type="success" />

            <form [formGroup]="form" (ngSubmit)="onSubmit()">
              <div class="form-group">
                <label class="form-label">Nombre del plato</label>
                <input type="text" class="form-control" [class.is-invalid]="isInvalid('name')"
                  formControlName="name" placeholder="Pasta Carbonara" />
                <span *ngIf="isInvalid('name')" class="invalid-feedback">Campo requerido.</span>
              </div>

              <div class="form-group">
                <label class="form-label">Descripción</label>
                <textarea class="form-control" [class.is-invalid]="isInvalid('description')"
                  formControlName="description" rows="3"
                  placeholder="Descripción detallada del plato..."></textarea>
                <span *ngIf="isInvalid('description')" class="invalid-feedback">Campo requerido.</span>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Precio (COP)</label>
                  <input type="number" class="form-control" [class.is-invalid]="isInvalid('price')"
                    formControlName="price" placeholder="25000" min="1" />
                  <span *ngIf="isInvalid('price')" class="invalid-feedback">
                    <ng-container *ngIf="form.get('price')?.errors?.['required']">Campo requerido.</ng-container>
                    <ng-container *ngIf="form.get('price')?.errors?.['positiveInteger']">Debe ser un entero positivo.</ng-container>
                  </span>
                </div>
                <div class="form-group">
                  <label class="form-label">ID Categoría</label>
                  <input type="number" class="form-control" [class.is-invalid]="isInvalid('categoryId')"
                    formControlName="categoryId" placeholder="1" min="1" />
                  <span *ngIf="isInvalid('categoryId')" class="invalid-feedback">Campo requerido.</span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">URL de imagen</label>
                <input type="url" class="form-control" [class.is-invalid]="isInvalid('imageUrl')"
                  formControlName="imageUrl" placeholder="https://ejemplo.com/plato.jpg" />
                <span *ngIf="isInvalid('imageUrl')" class="invalid-feedback">Campo requerido.</span>
              </div>

              <div class="form-group">
                <label class="form-label">ID del Restaurante</label>
                <input type="number" class="form-control" [class.is-invalid]="isInvalid('restaurantId')"
                  formControlName="restaurantId" placeholder="1" min="1" />
                <span *ngIf="isInvalid('restaurantId')" class="invalid-feedback">Campo requerido.</span>
              </div>

              <div style="display:flex;gap:12px;justify-content:flex-end">
                <a routerLink="/owner/dishes" class="btn btn-ghost">Cancelar</a>
                <button type="submit" class="btn btn-primary" [disabled]="loading">
                  <span *ngIf="loading" class="spinner" style="width:16px;height:16px;border-width:2px"></span>
                  {{ loading ? 'Creando...' : 'Crear Plato' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class DishNewPage {
  form: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private createDishUseCase: CreateDishUseCase
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [null, [Validators.required, positiveIntegerValidator()]],
      imageUrl: ['', Validators.required],
      categoryId: [null, [Validators.required, Validators.min(1)]],
      restaurantId: [null, [Validators.required, Validators.min(1)]],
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

    const { name, description, price, imageUrl, categoryId, restaurantId } = this.form.value;

    this.createDishUseCase
      .execute({
        name,
        description,
        price: Number(price),
        imageUrl,
        categoryId: Number(categoryId),
        restaurantId: Number(restaurantId),
      })
      .subscribe({
        next: (dish) => {
          this.loading = false;
          this.successMessage = `Plato "${dish.name}" creado exitosamente.`;
          this.form.reset();
        },
        error: (err: Error) => {
          this.loading = false;
          this.errorMessage = err.message;
        },
      });
  }
}
