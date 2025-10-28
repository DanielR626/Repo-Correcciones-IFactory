export class MaintenanceOrderEstimatedDeliveryAtVo {
  constructor(public readonly value: Date) {}
  static create(value: Date) { return new MaintenanceOrderEstimatedDeliveryAtVo(value); }
  getValue() { return this.value; }
}
