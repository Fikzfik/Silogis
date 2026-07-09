import { Entity } from "$lib/shared/domain/Entity";

interface StatsProps {
  totalProducts: number;
  totalSuppliers: number;
  totalOrders: number;
  pendingDeliveries: number;
}

export class DashboardStats extends Entity<string> {
  private props: StatsProps;

  constructor(id: string, props: StatsProps) {
    super(id);
    this.props = props;
  }

  public get totalProducts(): number {
    return this.props.totalProducts;
  }

  public get totalSuppliers(): number {
    return this.props.totalSuppliers;
  }

  public get totalOrders(): number {
    return this.props.totalOrders;
  }

  public get pendingDeliveries(): number {
    return this.props.pendingDeliveries;
  }
}
