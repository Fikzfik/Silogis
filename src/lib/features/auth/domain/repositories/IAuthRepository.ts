import type { User } from "../entities/User";
import type { LoginRequestDto } from "../../application/dto/LoginRequest.dto";

export interface IAuthRepository {
  login(credentials: LoginRequestDto): Promise<User>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
}
