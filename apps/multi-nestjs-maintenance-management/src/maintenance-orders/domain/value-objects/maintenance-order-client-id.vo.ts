export class MaintenanceOrderClientIdVo {
  constructor(public readonly value: string) {}
  static create(value: string) { if (!value) throw new Error('ClientId is required'); return new MaintenanceOrderClientIdVo(value); }
  getValue() { return this.value; }
}
