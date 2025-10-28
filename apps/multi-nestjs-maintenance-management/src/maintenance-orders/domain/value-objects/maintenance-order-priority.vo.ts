export class MaintenanceOrderPriorityVo {
  constructor(public readonly value: string) {}
  static create(value: string) { if (!value) throw new Error('Priority is required'); return new MaintenanceOrderPriorityVo(value); }
  getValue() { return this.value; }
}
