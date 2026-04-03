import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  RestaurantsPageResponseDto,
  MenuPageResponseDto,
  CreateOrderRequestDto,
  CreateOrderResponseDto,
  OrderHistoryEntryDto,
  OrderDto,
} from '../dto/client.dto';

@Injectable({ providedIn: 'root' })
export class ClientHttpService {
  private readonly msPlazoleta = environment.msPlazoleta;
  private readonly msTrazabilidad = environment.msTrazabilidad;

  constructor(private http: HttpClient) {}

  getRestaurants(page: number, size: number): Observable<RestaurantsPageResponseDto> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<RestaurantsPageResponseDto>(`${this.msPlazoleta}/api/v1/restaurant/`, {
      params,
    });
  }

  getMenu(
    restaurantId: number,
    categoryId: number | null,
    page: number,
    size: number
  ): Observable<MenuPageResponseDto> {
    let params = new HttpParams()
      .set('restaurantId', restaurantId)
      .set('page', page)
      .set('size', size);
    if (categoryId !== null) params = params.set('categoryId', categoryId);
    return this.http.get<MenuPageResponseDto>(`${this.msPlazoleta}/api/v1/dish/`, { params });
  }

  createOrder(dto: CreateOrderRequestDto): Observable<CreateOrderResponseDto> {
    return this.http.post<CreateOrderResponseDto>(`${this.msPlazoleta}/api/v1/order/`, dto);
  }

  cancelOrder(id: number): Observable<{ message: string }> {
    return this.http.patch<{ message: string }>(
      `${this.msPlazoleta}/api/v1/order/${id}/cancel`,
      {}
    );
  }

  getMyOrders(): Observable<OrderDto[]> {
    return this.http.get<OrderDto[]>(`${this.msPlazoleta}/api/v1/order/my-orders`);
  }

  getOrderHistory(orderId: number): Observable<OrderHistoryEntryDto[]> {
    return this.http.get<OrderHistoryEntryDto[]>(
      `${this.msTrazabilidad}/api/v1/traceability/order/${orderId}`
    );
  }
}
