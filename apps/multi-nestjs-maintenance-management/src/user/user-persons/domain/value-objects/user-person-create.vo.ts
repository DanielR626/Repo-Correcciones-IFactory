export class UserPersonCreatedVo {
  constructor(public readonly value: Date) {}

  static create(value: Date) {
    if (!value) throw new Error('UserPersonCreated is required');
    return new UserPersonCreatedVo(value);
  }

  getValue() {
    return this.value;
  }
}
