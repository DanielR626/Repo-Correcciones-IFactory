export class UserClientEmailVo {
  constructor(private readonly value: string) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value && !emailRegex.test(value)) throw new Error('Invalid email format');
  }

  static create(value: string) {
    return new UserClientEmailVo(value);
  }

  getValue() {
    return this.value;
  }
}