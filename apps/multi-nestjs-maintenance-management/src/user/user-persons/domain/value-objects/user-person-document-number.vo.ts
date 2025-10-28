export class UserPersonDocumentNumberVo {
  constructor(public readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('UserPersonDocumentNumber is required');
    return new UserPersonDocumentNumberVo(value);
  }

  getValue() {
    return this.value;
  }
}
