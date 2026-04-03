import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="badge" [ngClass]="cssClass">{{ label }}</span>`,
})
export class StatusBadgeComponent {
  @Input() status = '';

  get label(): string {
    const map: Record<string, string> = {
      PENDIENTE: 'Pendiente',
      EN_PREPARACION: 'En Preparación',
      LISTO: 'Listo',
      ENTREGADO: 'Entregado',
      CANCELADO: 'Cancelado',
    };
    return map[this.status] ?? this.status;
  }

  get cssClass(): string {
    const map: Record<string, string> = {
      PENDIENTE: 'badge-pendiente',
      EN_PREPARACION: 'badge-preparacion',
      LISTO: 'badge-listo',
      ENTREGADO: 'badge-entregado',
      CANCELADO: 'badge-cancelado',
    };
    return map[this.status] ?? '';
  }
}
