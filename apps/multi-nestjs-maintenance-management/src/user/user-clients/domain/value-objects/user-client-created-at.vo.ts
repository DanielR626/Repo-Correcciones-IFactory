export class UserClientCreatedAtVo {
  constructor(private readonly value: Date) {
    if (!(value instanceof Date)) throw new Error('CreatedAt must be a Date');
  }

  static create(value: Date) {
    return new UserClientCreatedAtVo(value);
  }

  getValue() {
    return this.value;
  }
}
