export class UserClientUpdatedAtVo {
  constructor(private readonly value: Date) {
    if (!(value instanceof Date)) throw new Error('UpdatedAt must be a Date');
  }

  static create(value: Date) {
    return new UserClientUpdatedAtVo(value);
  }

  getValue() {
    return this.value;
  }
}
