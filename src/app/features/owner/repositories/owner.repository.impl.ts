import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { OwnerRepository, PagedResult } from './owner.repository';
import { OwnerHttpService } from '../services/owner-http.service';
import {
  CreateEmployeeData,
  Dish,
  CreateDishData,
  UpdateDishData,
  EfficiencyData,
} from '../models/owner.model';
import {
  mapDishDtoToModel,
  mapEfficiencyDtoToModel,
  mapCreateEmployeeDataToDto,
} from '../mappers/owner.mapper';

@Injectable({ providedIn: 'root' })
export class OwnerRepositoryImpl extends OwnerRepository {
  constructor(private httpService: OwnerHttpService) {
    super();
  }

  createEmployee(data: CreateEmployeeData): Observable<void> {
    const dto = mapCreateEmployeeDataToDto(data);
    return this.httpService.createEmployee(dto).pipe(map(() => undefined));
  }

  getDishes(restaurantId: number, page: number, size: number): Observable<PagedResult<Dish>> {
    return this.httpService.getDishes(restaurantId, page, size).pipe(
      map((res) => ({
        content: res.data.content.map(mapDishDtoToModel),
        totalElements: res.data.totalElements,
        totalPages: res.data.totalPages,
      }))
    );
  }

  createDish(data: CreateDishData): Observable<Dish> {
    return this.httpService
      .createDish({
        name: data.name,
        description: data.description,
        price: data.price,
        imageUrl: data.imageUrl,
        categoryId: data.categoryId,
        restaurantId: data.restaurantId,
      })
      .pipe(map((res) => mapDishDtoToModel(res.data)));
  }

  updateDish(id: number, data: UpdateDishData): Observable<Dish> {
    return this.httpService
      .updateDish(id, { price: data.price, description: data.description })
      .pipe(map((res) => mapDishDtoToModel(res.data)));
  }

  toggleDish(id: number): Observable<{ id: number; active: boolean }> {
    return this.httpService
      .toggleDish(id)
      .pipe(map((res) => ({ id: res.data.id, active: res.data.active })));
  }

  getEfficiency(): Observable<EfficiencyData> {
    return this.httpService.getEfficiency().pipe(map(mapEfficiencyDtoToModel));
  }
}
