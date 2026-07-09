import type { DashboardStats } from "../entities/DashboardStats";

export interface IDashboardRepository {
  getStats(): Promise<DashboardStats>;
}
