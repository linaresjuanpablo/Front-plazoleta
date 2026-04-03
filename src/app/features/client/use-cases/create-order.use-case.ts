import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientRepositoryImpl } from '../repositories/client.repository.impl';
import { CartItem, ClientOrder } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class CreateOrderUseCase {
  constructor(private repository: ClientRepositoryImpl) {}

  execute(restaurantId: number, items: CartItem[]): Observable<ClientOrder> {
    return this.repository.createOrder(restaurantId, items);
  }
}
