export class MaintenanceOrderModelVo {
  constructor(public readonly value: string) {}
  static create(value: string) { if (!value) throw new Error('Model is required'); return new MaintenanceOrderModelVo(value); }
  getValue() { return this.value; }
}
