export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface RegisterResponse {
  message?: string;
  name: string;
  email: string;
  password: string;
}

// export interface RegisterResponse {
//   message: string;
//   token: string;
//   user: {
//     id: string;
//     name: string;
//     email: string;
//   };
// }

