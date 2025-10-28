export class QuoteUpdatedVo {
  constructor(private readonly value: Date) {
    if (!(value instanceof Date)) throw new Error('QuoteUpdatedVo: updated date invalid');
  }
  getValue() {
    return this.value;
  }
}
