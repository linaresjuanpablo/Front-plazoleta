import {
  CreateOwnerRequestDto,
  CreateOwnerResponseDto,
  CreateRestaurantRequestDto,
  CreateRestaurantResponseDto,
} from '../dto/admin.dto';
import {
  CreateOwnerData,
  CreatedOwner,
  CreateRestaurantData,
  CreatedRestaurant,
} from '../models/admin.model';

export function mapCreateOwnerDataToDto(data: CreateOwnerData): CreateOwnerRequestDto {
  return {
    name: data.name,
    lastName: data.lastName,
    dni: data.dni,
    phone: data.phone,
    birthDate:
      data.birthDate instanceof Date
        ? data.birthDate.toISOString().split('T')[0]
        : data.birthDate,
    email: data.email,
    password: data.password,
  };
}

export function mapCreateOwnerResponseToModel(dto: CreateOwnerResponseDto): CreatedOwner {
  return {
    id: dto.id,
    name: dto.name,
    lastName: dto.lastName,
    dni: dto.dni,
    phone: dto.phone,
    birthDate: new Date(dto.birthDate),
    email: dto.email,
    roleName: dto.roleName,
  };
}

export function mapCreateRestaurantDataToDto(data: CreateRestaurantData): CreateRestaurantRequestDto {
  return {
    name: data.name,
    nit: data.nit,
    address: data.address,
    phone: data.phone,
    logoUrl: data.logoUrl,
    ownerDni: data.ownerDni,
  };
}

export function mapCreateRestaurantResponseToModel(dto: CreateRestaurantResponseDto): CreatedRestaurant {
  return { name: dto.data.name, logoUrl: dto.data.logoUrl };
}
