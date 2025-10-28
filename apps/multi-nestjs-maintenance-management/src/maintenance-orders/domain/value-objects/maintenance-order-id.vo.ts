export class MaintenanceOrderIdVo {
  constructor(public readonly value: string) {}
  static create(value: string) {
    if (!value) throw new Error('MaintenanceOrderId is required');
    return new MaintenanceOrderIdVo(value);
  }
  getValue() {
    return this.value;
  }
}
