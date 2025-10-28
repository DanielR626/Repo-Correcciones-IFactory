export class QuoteCreatedVo {
  constructor(private readonly value: Date) {
    if (!(value instanceof Date)) throw new Error('QuoteCreatedVo: created date invalid');
  }
  getValue() {
    return this.value;
  }
}
