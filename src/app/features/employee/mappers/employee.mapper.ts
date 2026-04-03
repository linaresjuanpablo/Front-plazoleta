import { OrderDto } from '../dto/employee.dto';
import { EmployeeOrder } from '../models/employee.model';

export function mapOrderDtoToModel(dto: OrderDto): EmployeeOrder {
  return {
    id: dto.id,
    date: new Date(dto.date),
    status: dto.status as EmployeeOrder['status'],
    clientName: dto.clientName,
    dishes: dto.dishes.map((d) => ({ dishName: d.dishName, quantity: d.quantity })),
  };
}
