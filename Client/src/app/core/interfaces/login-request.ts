export interface LoginRequest {
  email: string;
  password: string;
}

export interface UserResponse {
  data: {

    id: string;
    userName: string;
    email: string;
    token: string;
  }
}