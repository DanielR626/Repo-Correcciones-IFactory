export class UserPersonAddressVo {
  constructor(public readonly value?: string) {}

  static create(value?: string) {
    return new UserPersonAddressVo(value);
  }

  getValue() {
    return this.value;
  }
}
