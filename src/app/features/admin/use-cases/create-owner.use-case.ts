import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AdminRepositoryImpl } from '../repositories/admin.repository.impl';
import { CreateOwnerData, CreatedOwner } from '../models/admin.model';

@Injectable({ providedIn: 'root' })
export class CreateOwnerUseCase {
  constructor(private repository: AdminRepositoryImpl) {}

  execute(data: CreateOwnerData): Observable<CreatedOwner> {
    return this.repository.createOwner(data);
  }
}
