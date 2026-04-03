import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ClientRepository } from './client.repository';
import { ClientHttpService } from '../services/client-http.service';
import {
  Restaurant,
  RestaurantsPage,
  MenuItem,
  MenuPage,
  ClientOrder,
  CartItem,
  OrderHistoryEntry,
} from '../models/client.model';
import {
  mapRestaurantDtoToModel,
  mapMenuItemDtoToModel,
  mapOrderDtoToModel,
  mapOrderHistoryDtoToModel,
} from '../mappers/client.mapper';

@Injectable({ providedIn: 'root' })
export class ClientRepositoryImpl extends ClientRepository {
  constructor(private httpService: ClientHttpService) {
    super();
  }

  getRestaurants(page: number, size: number): Observable<RestaurantsPage> {
    return this.httpService.getRestaurants(page, size).pipe(
      map((res) => ({
        content: res.data.content.map(mapRestaurantDtoToModel),
        totalElements: res.data.totalElements,
        totalPages: res.data.totalPages,
      }))
    );
  }

  getMenu(
    restaurantId: number,
    categoryId: number | null,
    page: number,
    size: number
  ): Observable<MenuPage> {
    return this.httpService.getMenu(restaurantId, categoryId, page, size).pipe(
      map((res) => ({
        content: res.data.content
          .map(mapMenuItemDtoToModel)
          .filter((item) => item.active),
        totalElements: res.data.totalElements,
        totalPages: res.data.totalPages,
      }))
    );
  }

  createOrder(restaurantId: number, items: CartItem[]): Observable<ClientOrder> {
    const dto = {
      restaurantId,
      dishes: items.map((i) => ({ dishId: i.dishId, quantity: i.quantity })),
    };
    return this.httpService.createOrder(dto).pipe(map((res) => mapOrderDtoToModel(res.data)));
  }

  cancelOrder(id: number): Observable<void> {
    return this.httpService.cancelOrder(id).pipe(map(() => undefined));
  }

  getMyOrders(): Observable<ClientOrder[]> {
    return this.httpService.getMyOrders().pipe(
      map((orders) => orders.map(mapOrderDtoToModel))
    );
  }

  getOrderHistory(orderId: number): Observable<OrderHistoryEntry[]> {
    return this.httpService
      .getOrderHistory(orderId)
      .pipe(map((entries) => entries.map(mapOrderHistoryDtoToModel)));
  }
}
