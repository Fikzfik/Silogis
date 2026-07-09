import { container } from "$lib/infrastructure/di/container";
import type { PageLoad } from "./$types";

export const load: PageLoad = async () => {
  const getStatsUseCase = container.getDashboardStatsUseCase();
  const stats = await getStatsUseCase.execute();

  return {
    stats: {
      totalProducts: stats.totalProducts,
      totalSuppliers: stats.totalSuppliers,
      totalOrders: stats.totalOrders,
      pendingDeliveries: stats.pendingDeliveries,
    },
  };
};
