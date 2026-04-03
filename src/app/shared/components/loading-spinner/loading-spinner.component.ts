import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loading-overlay" *ngIf="loading">
      <div class="spinner"></div>
      <span>{{ message }}</span>
    </div>
  `,
})
export class LoadingSpinnerComponent {
  @Input() loading = false;
  @Input() message = 'Cargando...';
}
