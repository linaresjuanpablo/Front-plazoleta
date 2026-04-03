import { Injectable } from '@angular/core';
import { JwtPayload, UserRole } from '../models/jwt-payload.model';

@Injectable({ providedIn: 'root' })
export class TokenService {
  private readonly TOKEN_KEY = 'auth_token';

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    const payload = this.decode(token);
    if (!payload) return false;
    return payload.exp * 1000 > Date.now();
  }

  getRole(): UserRole | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = this.decode(token);
    return (payload?.role as UserRole) ?? null;
  }

  getEmail(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = this.decode(token);
    return payload?.email ?? null;
  }

  getSub(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = this.decode(token);
    return payload?.sub ?? null;
  }

  private decode(token: string): JwtPayload | null {
    try {
      const base64Payload = token.split('.')[1];
      const payload = atob(base64Payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(payload) as JwtPayload;
    } catch {
      return null;
    }
  }
}
