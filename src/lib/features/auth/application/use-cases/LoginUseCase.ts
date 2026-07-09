import type { IAuthRepository } from "../../domain/repositories/IAuthRepository";
import { LoginRequestSchema, type LoginRequestDto } from "../dto/LoginRequest.dto";
import { Result } from "$lib/shared/domain/Result";
import type { User } from "../../domain/entities/User";

export class LoginUseCase {
  private authRepository: IAuthRepository;

  constructor(authRepository: IAuthRepository) {
    this.authRepository = authRepository;
  }

  /**
   * Orchestrates the login process: parses credentials, invokes repository, and returns a domain Result.
   */
  public async execute(request: LoginRequestDto): Promise<Result<User, string>> {
    const validation = LoginRequestSchema.safeParse(request);
    if (!validation.success) {
      const errorMsg = validation.error.issues.map((e) => e.message).join(", ");
      return Result.fail(errorMsg);
    }

    try {
      const user = await this.authRepository.login(validation.data);
      return Result.ok(user);
    } catch (err: any) {
      return Result.fail(err.message || "Gagal melakukan login. Email atau password salah.");
    }
  }
}
