import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OwnerRepositoryImpl } from '../repositories/owner.repository.impl';
import { EfficiencyData } from '../models/owner.model';

@Injectable({ providedIn: 'root' })
export class GetEfficiencyUseCase {
  constructor(private repository: OwnerRepositoryImpl) {}

  execute(): Observable<EfficiencyData> {
    return this.repository.getEfficiency();
  }
}
