export class MaintenanceOrderReceivedAtVo {
  constructor(public readonly value: Date) {}
  static create(value: Date) { return new MaintenanceOrderReceivedAtVo(value); }
  getValue() { return this.value; }
}
