export interface UserResponse {
  id: number;
  email: string;
  name: string;
  createdAt: string;
}

export interface LoginResponse {
  token: string;
  expiresInSeconds: number;
  user: UserResponse;
}
