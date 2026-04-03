import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  CreateOwnerRequestDto,
  CreateOwnerResponseDto,
  CreateRestaurantRequestDto,
  CreateRestaurantResponseDto,
} from '../dto/admin.dto';

@Injectable({ providedIn: 'root' })
export class AdminHttpService {
  private readonly msUsuarios = environment.msUsuarios;
  private readonly msPlazoleta = environment.msPlazoleta;

  constructor(private http: HttpClient) {}

  createOwner(dto: CreateOwnerRequestDto): Observable<CreateOwnerResponseDto> {
    return this.http.post<CreateOwnerResponseDto>(`${this.msUsuarios}/api/v1/user/`, dto);
  }

  createRestaurant(dto: CreateRestaurantRequestDto): Observable<CreateRestaurantResponseDto> {
    return this.http.post<CreateRestaurantResponseDto>(`${this.msPlazoleta}/api/v1/restaurant/`, dto);
  }
}
