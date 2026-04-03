import {
  mapRestaurantDtoToModel,
  mapMenuItemDtoToModel,
  mapOrderDtoToModel,
  mapOrderHistoryDtoToModel,
} from './client.mapper';
import { RestaurantDto, MenuItemDto, OrderDto, OrderHistoryEntryDto } from '../dto/client.dto';

describe('Client Mappers', () => {
  describe('mapRestaurantDtoToModel', () => {
    it('should map restaurant DTO to model', () => {
      const dto: RestaurantDto = { id: 1, name: 'La Trattoria', logoUrl: 'http://logo.url' };
      const result = mapRestaurantDtoToModel(dto);
      expect(result.id).toBe(1);
      expect(result.name).toBe('La Trattoria');
      expect(result.logoUrl).toBe('http://logo.url');
    });
  });

  describe('mapMenuItemDtoToModel', () => {
    it('should map menu item DTO to model', () => {
      const dto: MenuItemDto = {
        id: 5,
        name: 'Pizza Margherita',
        description: 'Classic pizza',
        price: 25000,
        imageUrl: 'http://pizza.jpg',
        categoryId: 1,
        active: true,
      };
      const result = mapMenuItemDtoToModel(dto);
      expect(result.id).toBe(5);
      expect(result.price).toBe(25000);
      expect(result.active).toBe(true);
    });
  });

  describe('mapOrderDtoToModel', () => {
    it('should map order DTO to model with Date', () => {
      const dto: OrderDto = {
        id: 10,
        date: '2024-01-15T12:00:00Z',
        status: 'PENDIENTE',
        clientId: 2,
        restaurantId: 1,
        dishes: [{ dishId: 5, dishName: 'Pizza', quantity: 2 }],
      };
      const result = mapOrderDtoToModel(dto);
      expect(result.id).toBe(10);
      expect(result.date).toBeInstanceOf(Date);
      expect(result.status).toBe('PENDIENTE');
      expect(result.dishes.length).toBe(1);
    });
  });

  describe('mapOrderHistoryDtoToModel', () => {
    it('should map history entry DTO to model', () => {
      const dto: OrderHistoryEntryDto = {
        timestamp: '2024-01-15T12:30:00Z',
        previousStatus: 'PENDIENTE',
        newStatus: 'EN_PREPARACION',
        employeeName: 'Carlos López',
      };
      const result = mapOrderHistoryDtoToModel(dto);
      expect(result.timestamp).toBeInstanceOf(Date);
      expect(result.previousStatus).toBe('PENDIENTE');
      expect(result.newStatus).toBe('EN_PREPARACION');
      expect(result.employeeName).toBe('Carlos López');
    });
  });
});
