export interface OrderDishDto {
  dishName: string;
  quantity: number;
}

export interface OrderDto {
  id: number;
  date: string;
  status: string;
  clientName: string;
  dishes: OrderDishDto[];
}

export interface OrdersPageResponseDto {
  message: string;
  data: {
    content: OrderDto[];
    totalElements: number;
    totalPages: number;
  };
}

export interface DeliverOrderRequestDto {
  pin: string;
}

export interface DeliverOrderResponseDto {
  message: string;
  data: { id: number; status: string };
}

export interface AssignOrderResponseDto {
  message: string;
  data: unknown;
}

export interface ReadyOrderResponseDto {
  message: string;
  data: unknown;
}
