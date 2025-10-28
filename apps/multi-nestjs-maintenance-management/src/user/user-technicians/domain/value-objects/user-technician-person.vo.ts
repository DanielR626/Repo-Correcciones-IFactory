export class UserTechnicianPersonVo {
  constructor(public readonly value: any) {}

  static create(value: any) {
    if (!value) throw new Error('UserTechnicianPerson is required');
    return new UserTechnicianPersonVo(value);
  }

  getValue() {
    return this.value;
  }
}
