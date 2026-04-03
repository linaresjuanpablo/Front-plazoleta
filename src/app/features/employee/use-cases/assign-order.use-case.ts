import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployeeRepositoryImpl } from '../repositories/employee.repository.impl';

@Injectable({ providedIn: 'root' })
export class AssignOrderUseCase {
  constructor(private repository: EmployeeRepositoryImpl) {}

  execute(id: number): Observable<void> {
    return this.repository.assignOrder(id);
  }
}
