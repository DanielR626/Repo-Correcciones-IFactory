export class UserPersonUpdatedVo {
  constructor(public readonly value: Date) {}

  static create(value: Date) {
    if (!value) throw new Error('UserPersonUpdated is required');
    return new UserPersonUpdatedVo(value);
  }

  getValue() {
    return this.value;
  }
}
