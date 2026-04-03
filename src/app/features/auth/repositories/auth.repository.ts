import { Observable } from 'rxjs';
import { AuthToken, LoginCredentials, RegisterClientData, RegisteredUser } from '../models/auth.model';

export abstract class AuthRepository {
  abstract login(credentials: LoginCredentials): Observable<AuthToken>;
  abstract registerClient(data: RegisterClientData): Observable<RegisteredUser>;
}
