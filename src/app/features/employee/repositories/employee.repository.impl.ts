import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { EmployeeRepository } from './employee.repository';
import { EmployeeHttpService } from '../services/employee-http.service';
import { EmployeeOrder, OrdersPage } from '../models/employee.model';
import { mapOrderDtoToModel } from '../mappers/employee.mapper';

@Injectable({ providedIn: 'root' })
export class EmployeeRepositoryImpl extends EmployeeRepository {
  constructor(private httpService: EmployeeHttpService) {
    super();
  }

  getOrders(status: string, page: number, size: number): Observable<OrdersPage> {
    return this.httpService.getOrders(status, page, size).pipe(
      map((res) => ({
        content: res.data.content.map(mapOrderDtoToModel),
        totalElements: res.data.totalElements,
        totalPages: res.data.totalPages,
      }))
    );
  }

  assignOrder(id: number): Observable<void> {
    return this.httpService.assignOrder(id).pipe(map(() => undefined));
  }

  markReady(id: number): Observable<void> {
    return this.httpService.markReady(id).pipe(map(() => undefined));
  }

  deliverOrder(id: number, pin: string): Observable<EmployeeOrder> {
    return this.httpService.deliverOrder(id, { pin }).pipe(
      map((res) => ({
        id: res.data.id,
        date: new Date(),
        status: res.data.status as EmployeeOrder['status'],
        clientName: '',
        dishes: [],
      }))
    );
  }
}
