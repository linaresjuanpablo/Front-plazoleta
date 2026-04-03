import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientRepositoryImpl } from '../repositories/client.repository.impl';

@Injectable({ providedIn: 'root' })
export class CancelOrderUseCase {
  constructor(private repository: ClientRepositoryImpl) {}

  execute(id: number): Observable<void> {
    return this.repository.cancelOrder(id);
  }
}
