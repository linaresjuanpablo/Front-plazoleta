import { TestBed } from '@angular/core/testing';
import { TokenService } from './token.service';

// Mock JWT token for testing
// Payload: { sub: '1', email: 'test@test.com', role: 'CLIENTE', iat: 1000000, exp: 9999999999 }
const MOCK_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' +
  btoa(JSON.stringify({ sub: '1', email: 'test@test.com', role: 'CLIENTE', iat: 1000000, exp: 9999999999 }))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_') +
  '.signature';

describe('TokenService', () => {
  let service: TokenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TokenService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set and get token', () => {
    service.setToken('my-token');
    expect(service.getToken()).toBe('my-token');
  });

  it('should remove token', () => {
    service.setToken('my-token');
    service.removeToken();
    expect(service.getToken()).toBeNull();
  });

  it('should return false when no token', () => {
    expect(service.isAuthenticated()).toBe(false);
  });

  it('should extract role from token', () => {
    service.setToken(MOCK_TOKEN);
    expect(service.getRole()).toBe('CLIENTE');
  });

  it('should extract email from token', () => {
    service.setToken(MOCK_TOKEN);
    expect(service.getEmail()).toBe('test@test.com');
  });
});
