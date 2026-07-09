import type { IDashboardRepository } from "../../domain/repositories/IDashboardRepository";
import type { DashboardStats } from "../../domain/entities/DashboardStats";

export class GetDashboardStatsUseCase {
  private dashboardRepository: IDashboardRepository;

  constructor(dashboardRepository: IDashboardRepository) {
    this.dashboardRepository = dashboardRepository;
  }

  public async execute(): Promise<DashboardStats> {
    return this.dashboardRepository.getStats();
  }
}
