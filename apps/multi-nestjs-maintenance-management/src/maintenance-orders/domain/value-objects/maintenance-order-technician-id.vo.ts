export class MaintenanceOrderTechnicianIdVo {
  constructor(public readonly value?: string) {}
  static create(value?: string) { return new MaintenanceOrderTechnicianIdVo(value); }
  getValue() { return this.value; }
}
