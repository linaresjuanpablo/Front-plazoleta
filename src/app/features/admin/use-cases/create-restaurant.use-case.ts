import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AdminRepositoryImpl } from '../repositories/admin.repository.impl';
import { CreateRestaurantData, CreatedRestaurant } from '../models/admin.model';

@Injectable({ providedIn: 'root' })
export class CreateRestaurantUseCase {
  constructor(private repository: AdminRepositoryImpl) {}

  execute(data: CreateRestaurantData): Observable<CreatedRestaurant> {
    return this.repository.createRestaurant(data);
  }
}
