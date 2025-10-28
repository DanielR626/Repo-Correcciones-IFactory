export class MaintenanceOrderEquipmentTypeVo {
  constructor(public readonly value: string) {}
  static create(value: string) {
    if (!value) throw new Error('EquipmentType is required');
    return new MaintenanceOrderEquipmentTypeVo(value);
  }
  getValue() { return this.value; }
}
