import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OwnerRepositoryImpl } from '../repositories/owner.repository.impl';
import { CreateEmployeeData } from '../models/owner.model';

@Injectable({ providedIn: 'root' })
export class CreateEmployeeUseCase {
  constructor(private repository: OwnerRepositoryImpl) {}

  execute(data: CreateEmployeeData): Observable<void> {
    return this.repository.createEmployee(data);
  }
}
