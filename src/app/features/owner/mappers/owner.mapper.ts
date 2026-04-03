import { DishDto, EfficiencyResponseDto } from '../dto/owner.dto';
import { Dish, EfficiencyData, CreateEmployeeData } from '../models/owner.model';

export function mapDishDtoToModel(dto: DishDto): Dish {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    price: dto.price,
    imageUrl: dto.imageUrl,
    categoryId: dto.categoryId,
    restaurantId: dto.restaurantId ?? 0,
    active: dto.active,
  };
}

export function mapEfficiencyDtoToModel(dto: EfficiencyResponseDto): EfficiencyData {
  return {
    orderTimes: dto.orderTimes.map((o) => ({
      orderId: o.orderId,
      startTime: new Date(o.startTime),
      endTime: new Date(o.endTime),
      durationMinutes: o.durationMinutes,
    })),
    employeeRanking: dto.employeeRanking.map((e) => ({
      employeeName: e.employeeName,
      employeeId: e.employeeId,
      averageDurationMinutes: e.averageDurationMinutes,
      totalOrders: e.totalOrders,
    })),
  };
}

export function mapCreateEmployeeDataToDto(data: CreateEmployeeData) {
  return {
    name: data.name,
    lastName: data.lastName,
    dni: data.dni,
    phone: data.phone,
    email: data.email,
    password: data.password,
    birthDate:
      data.birthDate instanceof Date
        ? data.birthDate.toISOString().split('T')[0]
        : data.birthDate,
  };
}
