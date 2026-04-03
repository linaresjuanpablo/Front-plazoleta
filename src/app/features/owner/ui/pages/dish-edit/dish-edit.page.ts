import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../../../shared/components/sidebar/sidebar.component';
import { AlertMessageComponent } from '../../../../../shared/components/alert-message/alert-message.component';
import { UpdateDishUseCase } from '../../../use-cases/update-dish.use-case';
import { positiveIntegerValidator } from '../../../../../shared/validators/custom-validators';

@Component({
  selector: 'app-dish-edit-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, SidebarComponent, AlertMessageComponent],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <div class="topbar">
          <span class="topbar-title">Editar Plato</span>
        </div>
        <div class="page-container">
          <div class="page-header">
            <h2 class="page-title">Editar Plato #{{ dishId }}</h2>
            <a routerLink="/owner/dishes" class="btn btn-ghost btn-sm">← Volver</a>
          </div>

          <div class="card" style="max-width:500px">
            <app-alert-message [message]="errorMessage" type="error" />
            <app-alert-message [message]="successMessage" type="success" />

            <p class="text-muted mb-2" style="font-size:13px">
              Solo se puede modificar el precio y la descripción de un plato existente.
            </p>

            <form [formGroup]="form" (ngSubmit)="onSubmit()">
              <div class="form-group">
                <label class="form-label">Nuevo Precio (COP)</label>
                <input type="number" class="form-control" [class.is-invalid]="isInvalid('price')"
                  formControlName="price" placeholder="25000" min="1" />
                <span *ngIf="isInvalid('price')" class="invalid-feedback">
                  <ng-container *ngIf="form.get('price')?.errors?.['required']">Campo requerido.</ng-container>
                  <ng-container *ngIf="form.get('price')?.errors?.['positiveInteger']">Debe ser un entero positivo mínimo 1.</ng-container>
                </span>
              </div>

              <div class="form-group">
                <label class="form-label">Nueva Descripción</label>
                <textarea class="form-control" [class.is-invalid]="isInvalid('description')"
                  formControlName="description" rows="4"
                  placeholder="Descripción actualizada del plato..."></textarea>
                <span *ngIf="isInvalid('description')" class="invalid-feedback">Campo requerido.</span>
              </div>

              <div style="display:flex;gap:12px;justify-content:flex-end">
                <a routerLink="/owner/dishes" class="btn btn-ghost">Cancelar</a>
                <button type="submit" class="btn btn-primary" [disabled]="loading">
                  <span *ngIf="loading" class="spinner" style="width:16px;height:16px;border-width:2px"></span>
                  {{ loading ? 'Guardando...' : 'Guardar Cambios' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class DishEditPage implements OnInit {
  form: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';
  dishId = 0;

  constructor(
    private fb: FormBuilder,
    private updateDishUseCase: UpdateDishUseCase,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      price: [null, [Validators.required, positiveIntegerValidator()]],
      description: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.dishId = Number(this.route.snapshot.paramMap.get('id'));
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

    const { price, description } = this.form.value;

    this.updateDishUseCase
      .execute(this.dishId, { price: Number(price), description })
      .subscribe({
        next: (dish) => {
          this.loading = false;
          this.successMessage = `Plato "${dish.name}" actualizado exitosamente.`;
          setTimeout(() => this.router.navigate(['/owner/dishes']), 1500);
        },
        error: (err: Error) => {
          this.loading = false;
          this.errorMessage = err.message;
        },
      });
  }
}
