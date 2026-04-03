export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface LoginResponseDto {
  token: string;
  tokenType: string;
}

export interface RegisterClientRequestDto {
  name: string;
  lastName: string;
  dni: string;
  phone: string;
  email: string;
  password: string;
  birthDate: string; // ISO date string
}

export interface RegisterClientResponseDto {
  id: number;
  name: string;
  lastName: string;
  roleName: string;
}
