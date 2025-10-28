export class UserPersonIdVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('UserPersonId is required');
    return new UserPersonIdVo(value);
  }

  getValue() {
    return this.value;
  }
}
