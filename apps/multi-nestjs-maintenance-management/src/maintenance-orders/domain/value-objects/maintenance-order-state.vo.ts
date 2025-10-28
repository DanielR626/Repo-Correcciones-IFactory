export class MaintenanceOrderStateVo {
  constructor(public readonly value: string) {}
  static create(value: string) { if (!value) throw new Error('State is required'); return new MaintenanceOrderStateVo(value); }
  getValue() { return this.value; }
}
