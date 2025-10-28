export class UserClientObservationsVo {
  constructor(public readonly value?: string) {}

  static create(value?: string) {
    return new UserClientObservationsVo(value);
  }

  getValue() {
    return this.value;
  }
}
