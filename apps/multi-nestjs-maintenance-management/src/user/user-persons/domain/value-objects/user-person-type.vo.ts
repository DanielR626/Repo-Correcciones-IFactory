export class UserPersonTypeVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    return new UserPersonTypeVo(value);
  }

  getValue() {
    return this.value;
  }
}
