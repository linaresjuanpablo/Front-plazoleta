import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OwnerRepositoryImpl } from '../repositories/owner.repository.impl';
import { UpdateDishData, Dish } from '../models/owner.model';

@Injectable({ providedIn: 'root' })
export class UpdateDishUseCase {
  constructor(private repository: OwnerRepositoryImpl) {}

  execute(id: number, data: UpdateDishData): Observable<Dish> {
    return this.repository.updateDish(id, data);
  }
}
