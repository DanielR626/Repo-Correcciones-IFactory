export class UserClientAddressVo {
  constructor(private readonly value: string) {}

  static create(value: string) {
    return new UserClientAddressVo(value);
  }

  getValue() {
    return this.value;
  }
}