export class UserTechnicianStatusVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('UserTechnicianStatus is required');
    return new UserTechnicianStatusVo(value);
  }

  getValue() {
    return this.value;
  }
}
