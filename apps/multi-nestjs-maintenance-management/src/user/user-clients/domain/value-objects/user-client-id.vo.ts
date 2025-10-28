export class UserClientIdVo {
  constructor(private readonly value: string) {
    if (!value) throw new Error('UserClientId is required');
  }

  static create(value: string) {
    return new UserClientIdVo(value);
  }

  getValue() {
    return this.value;
  }
}
