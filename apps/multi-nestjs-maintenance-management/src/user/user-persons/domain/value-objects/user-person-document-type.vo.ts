export class UserPersonDocumentTypeVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    return new UserPersonDocumentTypeVo(value);
  }

  getValue() {
    return this.value;
  }
}
