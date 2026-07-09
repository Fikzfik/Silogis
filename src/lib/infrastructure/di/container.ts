import { FetchHttpClient } from "$lib/shared/infrastructure/HttpClient";
import { ApiAuthRepository } from "$lib/features/auth/infrastructure/repositories/ApiAuthRepository";
import { LoginUseCase } from "$lib/features/auth/application/use-cases/LoginUseCase";
import { ApiDashboardRepository } from "$lib/features/dashboard/infrastructure/repositories/ApiDashboardRepository";
import { GetDashboardStatsUseCase } from "$lib/features/dashboard/application/use-cases/GetDashboardStatsUseCase";

class DIContainer {
  private static instance: DIContainer;

  // HttpClient shared instance
  private httpClient = new FetchHttpClient("https://api.silogis.com");

  // Repositories (mapped to interfaces implicitly)
  private authRepository = new ApiAuthRepository(this.httpClient);
  private dashboardRepository = new ApiDashboardRepository(this.httpClient);

  private constructor() {}

  public static getInstance(): DIContainer {
    if (!DIContainer.instance) {
      DIContainer.instance = new DIContainer();
    }
    return DIContainer.instance;
  }

  /**
   * Resolves and returns the Login Use Case.
   */
  public getLoginUseCase(): LoginUseCase {
    return new LoginUseCase(this.authRepository);
  }

  /**
   * Resolves and returns the Get Dashboard Stats Use Case.
   */
  public getDashboardStatsUseCase(): GetDashboardStatsUseCase {
    return new GetDashboardStatsUseCase(this.dashboardRepository);
  }
}

// Export a singleton instance of the container
export const container = DIContainer.getInstance();
export type Container = typeof container;
