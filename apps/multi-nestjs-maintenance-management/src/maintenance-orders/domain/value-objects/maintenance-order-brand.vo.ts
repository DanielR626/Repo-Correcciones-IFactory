export class MaintenanceOrderBrandVo {
  constructor(public readonly value: string) {}
  static create(value: string) { if (!value) throw new Error('Brand is required'); return new MaintenanceOrderBrandVo(value); }
  getValue() { return this.value; }
}
