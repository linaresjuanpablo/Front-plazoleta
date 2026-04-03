import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AdminRepository } from './admin.repository';
import { AdminHttpService } from '../services/admin-http.service';
import {
  CreateOwnerData,
  CreatedOwner,
  CreateRestaurantData,
  CreatedRestaurant,
} from '../models/admin.model';
import {
  mapCreateOwnerDataToDto,
  mapCreateOwnerResponseToModel,
  mapCreateRestaurantDataToDto,
  mapCreateRestaurantResponseToModel,
} from '../mappers/admin.mapper';

@Injectable({ providedIn: 'root' })
export class AdminRepositoryImpl extends AdminRepository {
  constructor(private httpService: AdminHttpService) {
    super();
  }

  createOwner(data: CreateOwnerData): Observable<CreatedOwner> {
    const dto = mapCreateOwnerDataToDto(data);
    return this.httpService.createOwner(dto).pipe(map(mapCreateOwnerResponseToModel));
  }

  createRestaurant(data: CreateRestaurantData): Observable<CreatedRestaurant> {
    const dto = mapCreateRestaurantDataToDto(data);
    return this.httpService.createRestaurant(dto).pipe(map(mapCreateRestaurantResponseToModel));
  }
}
