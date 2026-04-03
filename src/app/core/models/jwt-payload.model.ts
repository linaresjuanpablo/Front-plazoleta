export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

export type UserRole = 'ADMINISTRADOR' | 'PROPIETARIO' | 'EMPLEADO' | 'CLIENTE';
