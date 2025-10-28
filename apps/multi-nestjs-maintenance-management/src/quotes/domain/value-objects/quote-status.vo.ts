export class QuoteStatusVo {
  constructor(private readonly value: string) {
    if (!value) throw new Error('QuoteStatusVo: status is required');
  }
  getValue() {
    return this.value;
  }
}
