export class UserPersonEmailVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('UserPersonEmail is required');
    return new UserPersonEmailVo(value);
  }

  getValue() {
    return this.value;
  }
}
