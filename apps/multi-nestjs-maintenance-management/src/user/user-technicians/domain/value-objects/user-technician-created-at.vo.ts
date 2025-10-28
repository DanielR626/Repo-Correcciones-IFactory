export class UserTechnicianCreatedAtVo {
  constructor(public readonly value: Date) {}

  static create(value: Date) {
    if (!value) throw new Error('UserTechnicianCreatedAt is required');
    return new UserTechnicianCreatedAtVo(value);
  }

  getValue() {
    return this.value;
  }
}
