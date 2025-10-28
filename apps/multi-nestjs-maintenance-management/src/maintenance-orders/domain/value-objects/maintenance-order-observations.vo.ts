export class MaintenanceOrderObservationsVo {
  constructor(public readonly value?: string) {}
  static create(value?: string) { return new MaintenanceOrderObservationsVo(value); }
  getValue() { return this.value; }
}
