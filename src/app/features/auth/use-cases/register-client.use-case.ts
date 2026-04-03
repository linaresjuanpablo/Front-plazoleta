import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthRepositoryImpl } from '../repositories/auth.repository.impl';
import { RegisterClientData, RegisteredUser } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class RegisterClientUseCase {
  constructor(private repository: AuthRepositoryImpl) {}

  execute(data: RegisterClientData): Observable<RegisteredUser> {
    return this.repository.registerClient(data);
  }
}
