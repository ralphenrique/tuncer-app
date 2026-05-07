export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: "Rider" | "Merchant" | "Local Seller";
  address: string;
}

export type UserRole = User['role'];

export type UserInput = Omit<User, 'id'>;

export const USER_ROLES: UserRole[] = ['Rider', 'Merchant', 'Local Seller'];