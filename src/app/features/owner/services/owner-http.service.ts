import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  CreateEmployeeRequestDto,
  CreateEmployeeResponseDto,
  CreateDishRequestDto,
  DishResponseDto,
  UpdateDishRequestDto,
  ToggleDishResponseDto,
  PagedResponseDto,
  DishDto,
  EfficiencyResponseDto,
} from '../dto/owner.dto';

@Injectable({ providedIn: 'root' })
export class OwnerHttpService {
  private readonly msPlazoleta = environment.msPlazoleta;
  private readonly msTrazabilidad = environment.msTrazabilidad;

  constructor(private http: HttpClient) {}

  createEmployee(dto: CreateEmployeeRequestDto): Observable<CreateEmployeeResponseDto> {
    return this.http.post<CreateEmployeeResponseDto>(
      `${this.msPlazoleta}/api/v1/restaurant/employee`,
      dto
    );
  }

  getDishes(restaurantId: number, page = 0, size = 10): Observable<PagedResponseDto<DishDto>> {
    const params = new HttpParams()
      .set('restaurantId', restaurantId)
      .set('page', page)
      .set('size', size);
    return this.http.get<PagedResponseDto<DishDto>>(`${this.msPlazoleta}/api/v1/dish/`, { params });
  }

  createDish(dto: CreateDishRequestDto): Observable<DishResponseDto> {
    return this.http.post<DishResponseDto>(`${this.msPlazoleta}/api/v1/dish/`, dto);
  }

  updateDish(id: number, dto: UpdateDishRequestDto): Observable<DishResponseDto> {
    return this.http.put<DishResponseDto>(`${this.msPlazoleta}/api/v1/dish/${id}`, dto);
  }

  toggleDish(id: number): Observable<ToggleDishResponseDto> {
    return this.http.patch<ToggleDishResponseDto>(
      `${this.msPlazoleta}/api/v1/dish/${id}/enable`,
      {}
    );
  }

  getEfficiency(): Observable<EfficiencyResponseDto> {
    return this.http.get<EfficiencyResponseDto>(`${this.msTrazabilidad}/api/v1/traceability/efficiency`);
  }
}
