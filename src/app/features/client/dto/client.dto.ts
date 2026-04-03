export interface RestaurantDto {
  id: number;
  name: string;
  logoUrl: string;
}

export interface RestaurantsPageResponseDto {
  message: string;
  data: {
    content: RestaurantDto[];
    totalElements: number;
    totalPages: number;
  };
}

export interface MenuItemDto {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  active: boolean;
}

export interface MenuPageResponseDto {
  message: string;
  data: {
    content: MenuItemDto[];
    totalElements: number;
    totalPages: number;
  };
}

export interface CreateOrderRequestDto {
  restaurantId: number;
  dishes: { dishId: number; quantity: number }[];
}

export interface OrderDishDto {
  dishId: number;
  dishName: string;
  quantity: number;
}

export interface OrderDto {
  id: number;
  date: string;
  status: string;
  clientId: number;
  restaurantId: number;
  dishes: OrderDishDto[];
}

export interface CreateOrderResponseDto {
  message: string;
  data: OrderDto;
}

export interface OrderHistoryEntryDto {
  timestamp: string;
  previousStatus: string;
  newStatus: string;
  employeeName: string;
}

export interface MyOrdersResponseDto {
  message?: string;
  data?: OrderDto[];
}
