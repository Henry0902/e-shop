// src/app/models/auth-response.model.ts
export interface AuthResponse {
  token: string;
  username: string;
  role: string;
  email: string;
  // expiresIn?: number; // Nếu backend trả thêm thời gian hết hạn token
}
