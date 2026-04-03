import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OwnerRepositoryImpl } from '../repositories/owner.repository.impl';

@Injectable({ providedIn: 'root' })
export class ToggleDishUseCase {
  constructor(private repository: OwnerRepositoryImpl) {}

  execute(id: number): Observable<{ id: number; active: boolean }> {
    return this.repository.toggleDish(id);
  }
}
