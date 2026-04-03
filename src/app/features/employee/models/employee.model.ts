export type OrderStatus = 'PENDIENTE' | 'EN_PREPARACION' | 'LISTO' | 'ENTREGADO' | 'CANCELADO';

export interface OrderDish {
  dishName: string;
  quantity: number;
}

export interface EmployeeOrder {
  id: number;
  date: Date;
  status: OrderStatus;
  clientName: string;
  dishes: OrderDish[];
}

export interface OrdersPage {
  content: EmployeeOrder[];
  totalElements: number;
  totalPages: number;
}
