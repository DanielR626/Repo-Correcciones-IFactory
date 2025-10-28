export class UserClientPhoneVo {
  constructor(private readonly value: string) {}

  static create(value: string) {
    return new UserClientPhoneVo(value);
  }

  getValue() {
    return this.value;
  }
}