import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientRepositoryImpl } from '../repositories/client.repository.impl';
import { ClientOrder } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class GetMyOrdersUseCase {
  constructor(private repository: ClientRepositoryImpl) {}

  execute(): Observable<ClientOrder[]> {
    return this.repository.getMyOrders();
  }
}
