export interface AuthResponse {
<<<<<<< HEAD
  accessToken: string;
}
=======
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
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
