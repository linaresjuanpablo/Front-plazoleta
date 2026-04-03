export interface CreateOwnerData {
  name: string;
  lastName: string;
  dni: string;
  phone: string;
  birthDate: Date;
  email: string;
  password: string;
}

export interface CreatedOwner {
  id: number;
  name: string;
  lastName: string;
  dni: string;
  phone: string;
  birthDate: Date;
  email: string;
  roleName: string;
}

export interface CreateRestaurantData {
  name: string;
  nit: string;
  address: string;
  phone: string;
  logoUrl: string;
  ownerDni: string;
}

export interface CreatedRestaurant {
  name: string;
  logoUrl: string;
}
