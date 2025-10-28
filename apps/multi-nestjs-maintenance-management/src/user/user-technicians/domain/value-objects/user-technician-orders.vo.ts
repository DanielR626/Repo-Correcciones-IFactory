export class UserTechnicianOrdersVo {
  constructor(public readonly value: any[]) {}

  static create(value: any[]) {
    if (!value) throw new Error('UserTechnicianOrders is required');
    return new UserTechnicianOrdersVo(value);
  }

  getValue() {
    return this.value;
  }
}
