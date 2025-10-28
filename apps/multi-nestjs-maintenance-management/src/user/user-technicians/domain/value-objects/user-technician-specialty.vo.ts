export class UserTechnicianSpecialtyVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('UserTechnicianSpecialty is required');
    return new UserTechnicianSpecialtyVo(value);
  }

  getValue() {
    return this.value;
  }
}
