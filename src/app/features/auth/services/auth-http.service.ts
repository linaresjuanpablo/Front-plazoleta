import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  LoginRequestDto,
  LoginResponseDto,
  RegisterClientRequestDto,
  RegisterClientResponseDto,
} from '../dto/auth.dto';

@Injectable({ providedIn: 'root' })
export class AuthHttpService {
  private readonly baseUrl = environment.msUsuarios;

  constructor(private http: HttpClient) {}

  login(dto: LoginRequestDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(`${this.baseUrl}/api/v1/auth/login`, dto);
  }

  registerClient(dto: RegisterClientRequestDto): Observable<RegisterClientResponseDto> {
    return this.http.post<RegisterClientResponseDto>(`${this.baseUrl}/api/v1/user/client`, dto);
  }
}
