import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployeeRepositoryImpl } from '../repositories/employee.repository.impl';
import { OrdersPage } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class GetOrdersUseCase {
  constructor(private repository: EmployeeRepositoryImpl) {}

  execute(status: string, page = 0, size = 10): Observable<OrdersPage> {
    return this.repository.getOrders(status, page, size);
  }
}
