import { TestBed } from '@angular/core/testing';
import { LoginUseCase } from './login.use-case';
import { AuthRepositoryImpl } from '../repositories/auth.repository.impl';
import { TokenService } from '../../../core/services/token.service';
import { of } from 'rxjs';
import { AuthToken } from '../models/auth.model';

describe('LoginUseCase', () => {
  let useCase: LoginUseCase;
  let repositoryMock: jest.Mocked<AuthRepositoryImpl>;
  let tokenServiceMock: jest.Mocked<TokenService>;

  beforeEach(() => {
    repositoryMock = {
      login: jest.fn(),
      registerClient: jest.fn(),
    } as unknown as jest.Mocked<AuthRepositoryImpl>;

    tokenServiceMock = {
      setToken: jest.fn(),
      getToken: jest.fn(),
      removeToken: jest.fn(),
      isAuthenticated: jest.fn(),
      getRole: jest.fn(),
      getEmail: jest.fn(),
      getSub: jest.fn(),
    } as unknown as jest.Mocked<TokenService>;

    TestBed.configureTestingModule({
      providers: [
        LoginUseCase,
        { provide: AuthRepositoryImpl, useValue: repositoryMock },
        { provide: TokenService, useValue: tokenServiceMock },
      ],
    });

    useCase = TestBed.inject(LoginUseCase);
  });

  it('should be created', () => {
    expect(useCase).toBeTruthy();
  });

  it('should call repository login and store token', (done) => {
    const mockToken: AuthToken = { token: 'jwt-token-123', tokenType: 'Bearer' };
    repositoryMock.login.mockReturnValue(of(mockToken));

    useCase.execute({ email: 'test@test.com', password: '123456' }).subscribe({
      next: (result) => {
        expect(repositoryMock.login).toHaveBeenCalledWith({
          email: 'test@test.com',
          password: '123456',
        });
        expect(tokenServiceMock.setToken).toHaveBeenCalledWith('jwt-token-123');
        expect(result.token).toBe('jwt-token-123');
        done();
      },
    });
  });
});
