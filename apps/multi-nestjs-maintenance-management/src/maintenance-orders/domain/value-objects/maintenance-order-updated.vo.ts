export class MaintenanceOrderUpdatedVo {
  constructor(public readonly value: Date) {}
  static create(value: Date) { return new MaintenanceOrderUpdatedVo(value); }
  getValue() { return this.value; }
}
