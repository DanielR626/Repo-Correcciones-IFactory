export class UserTechnicianIdVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('UserTechnicianId is required');
    return new UserTechnicianIdVo(value);
  }

  getValue() {
    return this.value;
  }
}
