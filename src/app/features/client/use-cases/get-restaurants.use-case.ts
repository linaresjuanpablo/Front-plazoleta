import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientRepositoryImpl } from '../repositories/client.repository.impl';
import { RestaurantsPage } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class GetRestaurantsUseCase {
  constructor(private repository: ClientRepositoryImpl) {}

  execute(page = 0, size = 9): Observable<RestaurantsPage> {
    return this.repository.getRestaurants(page, size);
  }
}
