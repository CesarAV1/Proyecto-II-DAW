export interface AuthResponse {
  accessToken: string
}

export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  password: string
  firstName: string
  lastName: string
  email: string
}

export interface User {
  id: number
  username: string
  firstName: string
  lastName: string
  email: string
  roles: string[]
}
