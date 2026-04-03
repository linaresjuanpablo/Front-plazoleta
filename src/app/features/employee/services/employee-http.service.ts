import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  OrdersPageResponseDto,
  DeliverOrderRequestDto,
  DeliverOrderResponseDto,
  AssignOrderResponseDto,
  ReadyOrderResponseDto,
} from '../dto/employee.dto';

@Injectable({ providedIn: 'root' })
export class EmployeeHttpService {
  private readonly msPlazoleta = environment.msPlazoleta;

  constructor(private http: HttpClient) {}

  getOrders(status: string, page: number, size: number): Observable<OrdersPageResponseDto> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (status) params = params.set('status', status);
    return this.http.get<OrdersPageResponseDto>(`${this.msPlazoleta}/api/v1/order/`, { params });
  }

  assignOrder(id: number): Observable<AssignOrderResponseDto> {
    return this.http.patch<AssignOrderResponseDto>(
      `${this.msPlazoleta}/api/v1/order/${id}/assign`,
      {}
    );
  }

  markReady(id: number): Observable<ReadyOrderResponseDto> {
    return this.http.patch<ReadyOrderResponseDto>(
      `${this.msPlazoleta}/api/v1/order/${id}/ready`,
      {}
    );
  }

  deliverOrder(id: number, dto: DeliverOrderRequestDto): Observable<DeliverOrderResponseDto> {
    return this.http.patch<DeliverOrderResponseDto>(
      `${this.msPlazoleta}/api/v1/order/${id}/deliver`,
      dto
    );
  }
}
