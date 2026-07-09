import { User } from "../../domain/entities/User";
import type { LoginResponseDto } from "../../application/dto/LoginResponse.dto";

export class UserMapper {
  /**
   * Maps an API response DTO to a domain User entity.
   */
  public static toDomain(dto: LoginResponseDto): User {
    return new User(dto.id, {
      name: dto.name,
      nipnik: dto.nipnik,
      email: dto.email,
      role: dto.role as any,
      divisi: dto.divisi,
      phone: dto.phone,
      avatar: dto.avatar,
      token: dto.token,
    });
  }

  /**
   * Maps a domain User entity back to a persistence representation.
   */
  public static toPersistence(user: User): Record<string, any> {
    return {
      id: user.id,
      name: user.name,
      nipnik: user.nipnik,
      email: user.email,
      role: user.role,
      divisi: user.divisi,
      phone: user.phone,
      token: user.token,
    };
  }
}
