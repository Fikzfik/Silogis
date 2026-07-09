import type { IDashboardRepository } from "../../domain/repositories/IDashboardRepository";
import { DashboardStats } from "../../domain/entities/DashboardStats";
import type { IHttpClient } from "$lib/shared/infrastructure/HttpClient";

export class ApiDashboardRepository implements IDashboardRepository {
  private httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  public async getStats(): Promise<DashboardStats> {
    // In production, we'd call the API client:
    // const response = await this.httpClient.get<any>("/dashboard/stats");
    
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    return new DashboardStats("stats-today", {
      totalProducts: 245,
      totalSuppliers: 14,
      totalOrders: 1840,
      pendingDeliveries: 9,
    });
  }
}
