import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../services/cart.service';
import { CartItem } from '../../../models/client.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-sidebar" [class.open]="open">
      <div class="cart-header">
        <span class="cart-title">Mi Carrito ({{ cartService.count }})</span>
        <button class="btn btn-ghost btn-sm" (click)="close.emit()">✕</button>
      </div>

      <div class="cart-body">
        <div *ngIf="items.length === 0" class="empty-state" style="padding:24px 0">
          <p>El carrito está vacío</p>
        </div>

        <div class="cart-item" *ngFor="let item of items">
          <div class="cart-item-info">
            <div class="cart-item-name">{{ item.dishName }}</div>
            <div class="cart-item-price">{{ item.price | currency:'COP':'symbol':'1.0-0' }} c/u</div>
          </div>
          <div class="cart-item-qty">
            <button class="qty-btn" (click)="decrease(item)">−</button>
            <span>{{ item.quantity }}</span>
            <button class="qty-btn" (click)="increase(item)">+</button>
          </div>
        </div>
      </div>

      <div class="cart-footer" *ngIf="items.length > 0">
        <div class="cart-total">
          <span>Total</span>
          <span>{{ cartService.total | currency:'COP':'symbol':'1.0-0' }}</span>
        </div>
        <button class="btn btn-primary btn-full" (click)="checkout.emit()">
          Confirmar Pedido
        </button>
        <button class="btn btn-ghost btn-full mt-1" (click)="clear()">
          Limpiar carrito
        </button>
      </div>
    </div>
  `,
})
export class CartComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Output() checkout = new EventEmitter<void>();

  open = true;
  items: CartItem[] = [];

  constructor(public cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.items$.subscribe((items) => {
      this.items = items;
    });
  }

  increase(item: CartItem): void {
    this.cartService.updateQuantity(item.dishId, item.quantity + 1);
  }

  decrease(item: CartItem): void {
    this.cartService.updateQuantity(item.dishId, item.quantity - 1);
  }

  clear(): void {
    this.cartService.clear();
  }
}
