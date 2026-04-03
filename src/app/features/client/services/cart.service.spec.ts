import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with empty cart', () => {
    expect(service.items.length).toBe(0);
    expect(service.count).toBe(0);
    expect(service.total).toBe(0);
  });

  it('should add item to cart', () => {
    service.addItem({ dishId: 1, dishName: 'Pizza', price: 20000, quantity: 1 }, 1);
    expect(service.items.length).toBe(1);
    expect(service.count).toBe(1);
    expect(service.total).toBe(20000);
  });

  it('should increase quantity when adding same dish', () => {
    service.addItem({ dishId: 1, dishName: 'Pizza', price: 20000, quantity: 1 }, 1);
    service.addItem({ dishId: 1, dishName: 'Pizza', price: 20000, quantity: 1 }, 1);
    expect(service.items.length).toBe(1);
    expect(service.items[0].quantity).toBe(2);
  });

  it('should clear cart when adding item from different restaurant', () => {
    service.addItem({ dishId: 1, dishName: 'Pizza', price: 20000, quantity: 1 }, 1);
    service.addItem({ dishId: 2, dishName: 'Sushi', price: 30000, quantity: 1 }, 2);
    expect(service.items.length).toBe(1);
    expect(service.items[0].dishName).toBe('Sushi');
  });

  it('should remove item from cart when quantity reaches 0', () => {
    service.addItem({ dishId: 1, dishName: 'Pizza', price: 20000, quantity: 1 }, 1);
    service.updateQuantity(1, 0);
    expect(service.items.length).toBe(0);
  });

  it('should clear cart', () => {
    service.addItem({ dishId: 1, dishName: 'Pizza', price: 20000, quantity: 2 }, 1);
    service.clear();
    expect(service.items.length).toBe(0);
    expect(service.currentRestaurantId).toBeNull();
  });

  it('should calculate total correctly', () => {
    service.addItem({ dishId: 1, dishName: 'Pizza', price: 20000, quantity: 2 }, 1);
    service.addItem({ dishId: 2, dishName: 'Pasta', price: 15000, quantity: 1 }, 1);
    expect(service.total).toBe(55000);
  });
});
