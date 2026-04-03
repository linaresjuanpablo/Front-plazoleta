export interface Restaurant {
  id: number;
  name: string;
  logoUrl: string;
}

export interface RestaurantsPage {
  content: Restaurant[];
  totalElements: number;
  totalPages: number;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  active: boolean;
}

export interface MenuPage {
  content: MenuItem[];
  totalElements: number;
  totalPages: number;
}

export interface CartItem {
  dishId: number;
  dishName: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'PENDIENTE' | 'EN_PREPARACION' | 'LISTO' | 'ENTREGADO' | 'CANCELADO';

export interface OrderDish {
  dishId: number;
  dishName: string;
  quantity: number;
}

export interface ClientOrder {
  id: number;
  date: Date;
  status: OrderStatus;
  clientId: number;
  restaurantId: number;
  dishes: OrderDish[];
}

export interface OrderHistoryEntry {
  timestamp: Date;
  previousStatus: string;
  newStatus: string;
  employeeName: string;
}
