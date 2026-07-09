import { describe, it, expect, vi } from "vitest";
import { LoginUseCase } from "./LoginUseCase";
import type { IAuthRepository } from "../../domain/repositories/IAuthRepository";
import { User } from "../../domain/entities/User";

describe("LoginUseCase", () => {
  it("should successfully log in with valid credentials", async () => {
    // Arrange: Create a mock AuthRepository conforming to IAuthRepository
    const mockUser = new User("usr-test", {
      name: "Mock User",
      nipnik: "198001010001",
      email: "test@silogis.com",
      role: "admin",
    });
    
    const mockAuthRepository = {
      login: vi.fn().mockResolvedValue(mockUser),
      logout: vi.fn(),
      getCurrentUser: vi.fn(),
    } satisfies IAuthRepository;

    const useCase = new LoginUseCase(mockAuthRepository);

    // Act
    const result = await useCase.execute({
      nipnik: "198001010001",
      password: "password123",
    });

    // Assert
    expect(result.isSuccess).toBe(true);
    expect(result.value.name).toBe("Mock User");
    expect(mockAuthRepository.login).toHaveBeenCalledWith({
      nipnik: "198001010001",
      password: "password123",
    });
  });

  it("should fail when input validation is invalid", async () => {
    const mockAuthRepository = {
      login: vi.fn(),
      logout: vi.fn(),
      getCurrentUser: vi.fn(),
    } satisfies IAuthRepository;

    const useCase = new LoginUseCase(mockAuthRepository);

    // Act
    const result = await useCase.execute({
      nipnik: "12", // less than 3 chars
      password: "123", // less than 6 chars
    });

    // Assert
    expect(result.isSuccess).toBe(false);
    expect(result.error).toContain("NIP / NIK minimal 3 karakter");
    expect(result.error).toContain("Password minimal 6 karakter");
    expect(mockAuthRepository.login).not.toHaveBeenCalled();
  });
});
