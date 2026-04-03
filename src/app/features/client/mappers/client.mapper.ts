import {
  RestaurantDto,
  MenuItemDto,
  OrderDto,
  OrderHistoryEntryDto,
} from '../dto/client.dto';
import {
  Restaurant,
  MenuItem,
  ClientOrder,
  OrderHistoryEntry,
} from '../models/client.model';

export function mapRestaurantDtoToModel(dto: RestaurantDto): Restaurant {
  return { id: dto.id, name: dto.name, logoUrl: dto.logoUrl };
}

export function mapMenuItemDtoToModel(dto: MenuItemDto): MenuItem {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    price: dto.price,
    imageUrl: dto.imageUrl,
    categoryId: dto.categoryId,
    active: dto.active,
  };
}

export function mapOrderDtoToModel(dto: OrderDto): ClientOrder {
  return {
    id: dto.id,
    date: new Date(dto.date),
    status: dto.status as ClientOrder['status'],
    clientId: dto.clientId,
    restaurantId: dto.restaurantId,
    dishes: dto.dishes.map((d) => ({
      dishId: d.dishId,
      dishName: d.dishName,
      quantity: d.quantity,
    })),
  };
}

export function mapOrderHistoryDtoToModel(dto: OrderHistoryEntryDto): OrderHistoryEntry {
  return {
    timestamp: new Date(dto.timestamp),
    previousStatus: dto.previousStatus,
    newStatus: dto.newStatus,
    employeeName: dto.employeeName,
  };
}
