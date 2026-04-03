import {
  mapLoginResponseToModel,
  mapRegisterClientDataToDto,
  mapRegisterClientResponseToModel,
} from './auth.mapper';
import { LoginResponseDto, RegisterClientResponseDto } from '../dto/auth.dto';
import { RegisterClientData } from '../models/auth.model';

describe('Auth Mappers', () => {
  describe('mapLoginResponseToModel', () => {
    it('should map DTO to AuthToken model', () => {
      const dto: LoginResponseDto = { token: 'abc123', tokenType: 'Bearer' };
      const result = mapLoginResponseToModel(dto);
      expect(result.token).toBe('abc123');
      expect(result.tokenType).toBe('Bearer');
    });
  });

  describe('mapRegisterClientDataToDto', () => {
    it('should convert Date to ISO string', () => {
      const data: RegisterClientData = {
        name: 'Juan',
        lastName: 'Pérez',
        dni: '12345678',
        phone: '+573001234567',
        email: 'juan@test.com',
        password: 'secret',
        birthDate: new Date('2000-01-15'),
      };
      const dto = mapRegisterClientDataToDto(data);
      expect(dto.birthDate).toBe('2000-01-15');
    });
  });

  describe('mapRegisterClientResponseToModel', () => {
    it('should map DTO to RegisteredUser model', () => {
      const dto: RegisterClientResponseDto = {
        id: 1,
        name: 'Juan',
        lastName: 'Pérez',
        roleName: 'CLIENTE',
      };
      const result = mapRegisterClientResponseToModel(dto);
      expect(result.id).toBe(1);
      expect(result.name).toBe('Juan');
      expect(result.roleName).toBe('CLIENTE');
    });
  });
});
