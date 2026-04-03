import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.5);
      display: flex; align-items: center; justify-content: center;
      z-index: 1000;
    }
    .dialog {
      background: #fff;
      border-radius: 8px;
      padding: 28px 32px;
      max-width: 380px;
      width: 90%;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
    }
    .dialog-title { font-size: 17px; font-weight: 600; margin-bottom: 10px; }
    .dialog-message { color: #666; font-size: 14px; margin-bottom: 24px; }
    .dialog-actions { display: flex; gap: 12px; justify-content: flex-end; }
  `],
  template: `
    <div class="overlay" *ngIf="open" (click)="onCancel()">
      <div class="dialog" (click)="$event.stopPropagation()">
        <p class="dialog-title">{{ title }}</p>
        <p class="dialog-message">{{ message }}</p>
        <div class="dialog-actions">
          <button class="btn btn-ghost" (click)="onCancel()">Cancelar</button>
          <button class="btn btn-danger" (click)="onConfirm()">Confirmar</button>
        </div>
      </div>
    </div>
  `,
})
export class ConfirmDialogComponent {
  @Input() open = false;
  @Input() title = '¿Estás seguro?';
  @Input() message = 'Esta acción no se puede deshacer.';
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
