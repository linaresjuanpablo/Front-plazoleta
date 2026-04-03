export interface CreateEmployeeData {
  name: string;
  lastName: string;
  dni: string;
  phone: string;
  email: string;
  password: string;
  birthDate: Date;
}

export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  restaurantId: number;
  active: boolean;
}

export interface CreateDishData {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  restaurantId: number;
}

export interface UpdateDishData {
  price: number;
  description: string;
}

export interface EfficiencyData {
  orderTimes: OrderTime[];
  employeeRanking: EmployeeRanking[];
}

export interface OrderTime {
  orderId: number;
  startTime: Date;
  endTime: Date;
  durationMinutes: number;
}

export interface EmployeeRanking {
  employeeName: string;
  employeeId: number;
  averageDurationMinutes: number;
  totalOrders: number;
}
