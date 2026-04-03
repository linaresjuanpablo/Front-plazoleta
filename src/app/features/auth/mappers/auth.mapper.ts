import { LoginResponseDto, RegisterClientResponseDto } from '../dto/auth.dto';
import { AuthToken, RegisterClientData, RegisteredUser } from '../models/auth.model';

export function mapLoginResponseToModel(dto: LoginResponseDto): AuthToken {
  return { token: dto.token, tokenType: dto.tokenType };
}

export function mapRegisterClientDataToDto(data: RegisterClientData) {
  return {
    name: data.name,
    lastName: data.lastName,
    dni: data.dni,
    phone: data.phone,
    email: data.email,
    password: data.password,
    birthDate: data.birthDate instanceof Date
      ? data.birthDate.toISOString().split('T')[0]
      : data.birthDate,
  };
}

export function mapRegisterClientResponseToModel(dto: RegisterClientResponseDto): RegisteredUser {
  return {
    id: dto.id,
    name: dto.name,
    lastName: dto.lastName,
    roleName: dto.roleName,
  };
}
