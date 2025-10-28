export class MaintenanceOrderFailureDescriptionVo {
  constructor(public readonly value: string) {}
  static create(value: string) { if (!value) throw new Error('FailureDescription is required'); return new MaintenanceOrderFailureDescriptionVo(value); }
  getValue() { return this.value; }
}
