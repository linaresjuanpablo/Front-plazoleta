import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OwnerRepositoryImpl } from '../repositories/owner.repository.impl';
import { PagedResult } from '../repositories/owner.repository';
import { Dish } from '../models/owner.model';

@Injectable({ providedIn: 'root' })
export class GetDishesUseCase {
  constructor(private repository: OwnerRepositoryImpl) {}

  execute(restaurantId: number, page = 0, size = 10): Observable<PagedResult<Dish>> {
    return this.repository.getDishes(restaurantId, page, size);
  }
}
