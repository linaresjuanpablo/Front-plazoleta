import { Observable } from 'rxjs';
import {
  Restaurant,
  RestaurantsPage,
  MenuItem,
  MenuPage,
  ClientOrder,
  CartItem,
  OrderHistoryEntry,
} from '../models/client.model';

export abstract class ClientRepository {
  abstract getRestaurants(page: number, size: number): Observable<RestaurantsPage>;
  abstract getMenu(
    restaurantId: number,
    categoryId: number | null,
    page: number,
    size: number
  ): Observable<MenuPage>;
  abstract createOrder(restaurantId: number, items: CartItem[]): Observable<ClientOrder>;
  abstract cancelOrder(id: number): Observable<void>;
  abstract getMyOrders(): Observable<ClientOrder[]>;
  abstract getOrderHistory(orderId: number): Observable<OrderHistoryEntry[]>;
}
