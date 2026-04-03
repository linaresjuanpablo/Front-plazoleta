import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OwnerRepositoryImpl } from '../repositories/owner.repository.impl';
import { CreateDishData, Dish } from '../models/owner.model';

@Injectable({ providedIn: 'root' })
export class CreateDishUseCase {
  constructor(private repository: OwnerRepositoryImpl) {}

  execute(data: CreateDishData): Observable<Dish> {
    return this.repository.createDish(data);
  }
}
