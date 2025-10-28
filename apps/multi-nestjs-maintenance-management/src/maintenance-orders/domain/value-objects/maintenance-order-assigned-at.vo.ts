export class MaintenanceOrderAssignedAtVo {
  constructor(public readonly value: Date) {}
  static create(value: Date) { return new MaintenanceOrderAssignedAtVo(value); }
  getValue() { return this.value; }
}
