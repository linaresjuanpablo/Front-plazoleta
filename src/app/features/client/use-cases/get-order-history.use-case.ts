import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientRepositoryImpl } from '../repositories/client.repository.impl';
import { OrderHistoryEntry } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class GetOrderHistoryUseCase {
  constructor(private repository: ClientRepositoryImpl) {}

  execute(orderId: number): Observable<OrderHistoryEntry[]> {
    return this.repository.getOrderHistory(orderId);
  }
}
