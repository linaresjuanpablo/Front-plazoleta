import { Observable } from 'rxjs';
import { EmployeeOrder, OrdersPage } from '../models/employee.model';

export abstract class EmployeeRepository {
  abstract getOrders(status: string, page: number, size: number): Observable<OrdersPage>;
  abstract assignOrder(id: number): Observable<void>;
  abstract markReady(id: number): Observable<void>;
  abstract deliverOrder(id: number, pin: string): Observable<EmployeeOrder>;
}
