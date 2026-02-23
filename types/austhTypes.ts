export interface RegisterBody {
  email: string;
  name: string;
  password: string;
}

export interface RegisterResponse {
  accessToken: string;
  user: User;
}

export interface User {
  id: string;
  name: string;
  email: string;
  typeAccount: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}
