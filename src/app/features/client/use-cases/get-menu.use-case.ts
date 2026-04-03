import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientRepositoryImpl } from '../repositories/client.repository.impl';
import { MenuPage } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class GetMenuUseCase {
  constructor(private repository: ClientRepositoryImpl) {}

  execute(
    restaurantId: number,
    categoryId: number | null = null,
    page = 0,
    size = 12
  ): Observable<MenuPage> {
    return this.repository.getMenu(restaurantId, categoryId, page, size);
  }
}
