export class MaintenanceOrderCreatedVo {
  constructor(public readonly value: Date) {}
  static create(value: Date) { return new MaintenanceOrderCreatedVo(value); }
  getValue() { return this.value; }
}
