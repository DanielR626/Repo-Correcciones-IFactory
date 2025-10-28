export class UserClientNameVo {
  constructor(private readonly value: string) {
    if (!value) throw new Error('Name is required');
  }

  static create(value: string) {
    return new UserClientNameVo(value);
  }

  getValue() {
    return this.value;
  }
}