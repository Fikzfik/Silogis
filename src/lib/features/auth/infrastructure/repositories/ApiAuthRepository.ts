import type { IAuthRepository } from "../../domain/repositories/IAuthRepository";
import type { IHttpClient } from "$lib/shared/infrastructure/HttpClient";
import type { User } from "../../domain/entities/User";
import type { LoginRequestDto } from "../../application/dto/LoginRequest.dto";
import type { LoginResponseDto } from "../../application/dto/LoginResponse.dto";
import { UserMapper } from "../mappers/UserMapper";

export class ApiAuthRepository implements IAuthRepository {
  private httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  /**
   * Implements login flow by invoking the API and returning a mapped domain User.
   */
  public async login(credentials: LoginRequestDto): Promise<User> {
    const formData = new FormData();
    formData.append("username", credentials.username);
    formData.append("password", credentials.password);
    formData.append("captcha_id", credentials.captcha_id);
    formData.append("captcha_answer", credentials.captcha_answer);

    const response = await fetch("http://127.0.0.1:3000/v1/login", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      throw new Error(errorBody?.errors || errorBody?.message || `Login gagal dengan status ${response.status}`);
    }

    const resBody = await response.json();
    const loginData = resBody.data;

    if (loginData.access_token) {
      localStorage.setItem("access_token", loginData.access_token);
      localStorage.setItem("refresh_token", loginData.refresh_token || "");
    }

    const mockResponse: LoginResponseDto = {
      id: loginData.user.username,
      name: loginData.user.name,
      nipnik: loginData.user.username,
      email: loginData.user.email || "",
      role: loginData.user.role_active,
      divisi: "-",
      token: loginData.access_token,
    };
    
    return UserMapper.toDomain(mockResponse);
  }

  public async logout(): Promise<void> {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  }

  public async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem("access_token");
    if (!token) return null;
    return null;
  }
}
