export class MaintenanceOrderSerialNumberVo {
  constructor(public readonly value: string) {}
  static create(value: string) { if (!value) throw new Error('SerialNumber is required'); return new MaintenanceOrderSerialNumberVo(value); }
  getValue() { return this.value; }
}
