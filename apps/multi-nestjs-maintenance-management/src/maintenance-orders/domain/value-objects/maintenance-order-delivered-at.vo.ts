export class MaintenanceOrderDeliveredAtVo {
  constructor(public readonly value: Date) {}
  static create(value: Date) { return new MaintenanceOrderDeliveredAtVo(value); }
  getValue() { return this.value; }
}
