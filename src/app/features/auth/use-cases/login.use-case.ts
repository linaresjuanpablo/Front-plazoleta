import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthRepositoryImpl } from '../repositories/auth.repository.impl';
import { LoginCredentials, AuthToken } from '../models/auth.model';
import { TokenService } from '../../../core/services/token.service';

@Injectable({ providedIn: 'root' })
export class LoginUseCase {
  constructor(
    private repository: AuthRepositoryImpl,
    private tokenService: TokenService
  ) {}

  execute(credentials: LoginCredentials): Observable<AuthToken> {
    return this.repository.login(credentials).pipe(
      tap((authToken) => {
        this.tokenService.setToken(authToken.token);
      })
    );
  }
}
