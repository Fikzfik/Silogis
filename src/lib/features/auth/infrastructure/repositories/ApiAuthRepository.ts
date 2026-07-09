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
    // For demonstration, we simulate an API call with simulated credentials:
    await new Promise((resolve) => setTimeout(resolve, 800));

    let role = "";
    let name = "";
    let divisi = "";
    let id = "";
    let email = "";

    if (credentials.nipnik === "198001010001" && credentials.password === "admin123") {
      id = "usr-001";
      name = "Dr. Andi Wibowo, M.T.";
      role = "admin";
      divisi = "Biro Umum";
      email = "andi.wibowo@unair.ac.id";
    } else if (credentials.nipnik === "198001010002" && credentials.password === "driver123") {
      id = "usr-002";
      name = "Budi Santoso";
      role = "driver";
      divisi = "-";
      email = "budi.santoso@unair.ac.id";
    } else if (credentials.nipnik === "198001010003" && credentials.password === "user123") {
      id = "usr-003";
      name = "Siti Rahayu, S.E.";
      role = "user";
      divisi = "FEB";
      email = "siti.rahayu@unair.ac.id";
    } else {
      throw new Error("NIP / NIK atau password salah.");
    }

    const mockResponse: LoginResponseDto = {
      id,
      name,
      nipnik: credentials.nipnik,
      email,
      role,
      divisi,
      token: `jwt-token-${role}-12345`,
    };
    return UserMapper.toDomain(mockResponse);
  }

  public async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  public async getCurrentUser(): Promise<User | null> {
    return null;
  }
}
