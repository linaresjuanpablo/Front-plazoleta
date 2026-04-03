import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AuthRepository } from './auth.repository';
import { AuthHttpService } from '../services/auth-http.service';
import { AuthToken, LoginCredentials, RegisterClientData, RegisteredUser } from '../models/auth.model';
import {
  mapLoginResponseToModel,
  mapRegisterClientDataToDto,
  mapRegisterClientResponseToModel,
} from '../mappers/auth.mapper';

@Injectable({ providedIn: 'root' })
export class AuthRepositoryImpl extends AuthRepository {
  constructor(private httpService: AuthHttpService) {
    super();
  }

  login(credentials: LoginCredentials): Observable<AuthToken> {
    return this.httpService
      .login({ email: credentials.email, password: credentials.password })
      .pipe(map(mapLoginResponseToModel));
  }

  registerClient(data: RegisterClientData): Observable<RegisteredUser> {
    const dto = mapRegisterClientDataToDto(data);
    return this.httpService.registerClient(dto).pipe(map(mapRegisterClientResponseToModel));
  }
}
