import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="message" class="alert" [ngClass]="'alert-' + type">
      {{ message }}
    </div>
  `,
})
export class AlertMessageComponent {
  @Input() message = '';
  @Input() type: 'error' | 'success' | 'warning' = 'error';
}
