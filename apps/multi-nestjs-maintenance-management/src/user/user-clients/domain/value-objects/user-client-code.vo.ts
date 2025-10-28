export class UserClientCodeVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('ClientCode is required');
    return new UserClientCodeVo(value);
  }

  getValue() {
    return this.value;
  }
}
