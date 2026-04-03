export interface CreateOwnerRequestDto {
  name: string;
  lastName: string;
  dni: string;
  phone: string;
  birthDate: string;
  email: string;
  password: string;
}

export interface CreateOwnerResponseDto {
  id: number;
  name: string;
  lastName: string;
  dni: string;
  phone: string;
  birthDate: string;
  email: string;
  roleName: string;
}

export interface CreateRestaurantRequestDto {
  name: string;
  nit: string;
  address: string;
  phone: string;
  logoUrl: string;
  ownerDni: string;
}

export interface CreateRestaurantResponseDto {
  message: string;
  data: {
    name: string;
    logoUrl: string;
  };
}
