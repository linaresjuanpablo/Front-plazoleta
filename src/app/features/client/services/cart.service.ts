import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private restaurantId: number | null = null;
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>([]);

  items$ = this.itemsSubject.asObservable();

  get items(): CartItem[] {
    return this.itemsSubject.getValue();
  }

  get currentRestaurantId(): number | null {
    return this.restaurantId;
  }

  addItem(item: CartItem, restId: number): void {
    if (this.restaurantId !== null && this.restaurantId !== restId) {
      // Different restaurant — clear cart first
      this.clear();
    }
    this.restaurantId = restId;
    const current = this.itemsSubject.getValue();
    const existing = current.find((i) => i.dishId === item.dishId);
    if (existing) {
      existing.quantity += item.quantity;
      this.itemsSubject.next([...current]);
    } else {
      this.itemsSubject.next([...current, { ...item }]);
    }
  }

  updateQuantity(dishId: number, quantity: number): void {
    const current = this.itemsSubject.getValue();
    if (quantity <= 0) {
      this.itemsSubject.next(current.filter((i) => i.dishId !== dishId));
    } else {
      this.itemsSubject.next(
        current.map((i) => (i.dishId === dishId ? { ...i, quantity } : i))
      );
    }
  }

  removeItem(dishId: number): void {
    this.itemsSubject.next(this.itemsSubject.getValue().filter((i) => i.dishId !== dishId));
  }

  clear(): void {
    this.restaurantId = null;
    this.itemsSubject.next([]);
  }

  get total(): number {
    return this.itemsSubject.getValue().reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  get count(): number {
    return this.itemsSubject.getValue().reduce((sum, i) => sum + i.quantity, 0);
  }
}
