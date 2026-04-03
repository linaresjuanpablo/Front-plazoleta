import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployeeRepositoryImpl } from '../repositories/employee.repository.impl';
import { EmployeeOrder } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class DeliverOrderUseCase {
  constructor(private repository: EmployeeRepositoryImpl) {}

  execute(id: number, pin: string): Observable<EmployeeOrder> {
    return this.repository.deliverOrder(id, pin);
  }
}
