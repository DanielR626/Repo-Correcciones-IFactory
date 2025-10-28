export class UserTechnicianUpdatedAtVo {
  constructor(public readonly value: Date) {}

  static create(value: Date) {
    if (!value) throw new Error('UserTechnicianUpdatedAt is required');
    return new UserTechnicianUpdatedAtVo(value);
  }

  getValue() {
    return this.value;
  }
}
