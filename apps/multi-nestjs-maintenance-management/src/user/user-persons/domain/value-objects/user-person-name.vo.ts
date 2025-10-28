export class UserPersonNameVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('UserPersonName is required');
    return new UserPersonNameVo(value);
  }

  getValue() {
    return this.value;
  }
}
