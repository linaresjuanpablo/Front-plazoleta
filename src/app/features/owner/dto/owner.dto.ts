export interface CreateEmployeeRequestDto {
  name: string;
  lastName: string;
  dni: string;
  phone: string;
  email: string;
  password: string;
  birthDate: string;
}

export interface CreateEmployeeResponseDto {
  message: string;
  data: unknown;
}

export interface CreateDishRequestDto {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  restaurantId: number;
}

export interface DishDto {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  restaurantId?: number;
  active: boolean;
}

export interface DishResponseDto {
  message: string;
  data: DishDto;
}

export interface UpdateDishRequestDto {
  price: number;
  description: string;
}

export interface ToggleDishResponseDto {
  message: string;
  data: { id: number; active: boolean };
}

export interface PagedResponseDto<T> {
  message: string;
  data: {
    content: T[];
    totalElements: number;
    totalPages: number;
  };
}

export interface EfficiencyResponseDto {
  orderTimes: {
    orderId: number;
    startTime: string;
    endTime: string;
    durationMinutes: number;
  }[];
  employeeRanking: {
    employeeName: string;
    employeeId: number;
    averageDurationMinutes: number;
    totalOrders: number;
  }[];
}
