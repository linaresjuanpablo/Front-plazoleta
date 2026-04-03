import { Observable } from 'rxjs';
import {
  CreateEmployeeData,
  Dish,
  CreateDishData,
  UpdateDishData,
  EfficiencyData,
} from '../models/owner.model';

export interface PagedResult<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
}

export abstract class OwnerRepository {
  abstract createEmployee(data: CreateEmployeeData): Observable<void>;
  abstract getDishes(restaurantId: number, page: number, size: number): Observable<PagedResult<Dish>>;
  abstract createDish(data: CreateDishData): Observable<Dish>;
  abstract updateDish(id: number, data: UpdateDishData): Observable<Dish>;
  abstract toggleDish(id: number): Observable<{ id: number; active: boolean }>;
  abstract getEfficiency(): Observable<EfficiencyData>;
}
