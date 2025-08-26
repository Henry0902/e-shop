export interface User {
  userId?: number;
  username: string;
  email: string;
  role?: string; // 'Admin' | 'User'
  createdAt?: string;
}