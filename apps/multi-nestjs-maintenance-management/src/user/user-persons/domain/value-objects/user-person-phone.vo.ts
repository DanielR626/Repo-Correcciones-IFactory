export class UserPersonPhoneVo {
  constructor(public readonly value?: string) {}

  static create(value?: string) {
    return new UserPersonPhoneVo(value);
  }

  getValue() {
    return this.value;
  }
}
