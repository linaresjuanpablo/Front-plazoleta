export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthToken {
  token: string;
  tokenType: string;
}

export interface RegisterClientData {
  name: string;
  lastName: string;
  dni: string;
  phone: string;
  email: string;
  password: string;
  birthDate: Date;
}

export interface RegisteredUser {
  id: number;
  name: string;
  lastName: string;
  roleName: string;
}
