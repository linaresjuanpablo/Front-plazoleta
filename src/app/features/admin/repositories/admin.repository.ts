import { Observable } from 'rxjs';
import {
  CreateOwnerData,
  CreatedOwner,
  CreateRestaurantData,
  CreatedRestaurant,
} from '../models/admin.model';

export abstract class AdminRepository {
  abstract createOwner(data: CreateOwnerData): Observable<CreatedOwner>;
  abstract createRestaurant(data: CreateRestaurantData): Observable<CreatedRestaurant>;
}
