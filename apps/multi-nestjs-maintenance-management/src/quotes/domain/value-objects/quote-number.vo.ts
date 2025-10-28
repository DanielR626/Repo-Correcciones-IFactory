export class QuoteNumberVo {
  constructor(private readonly value: string) {
    if (!value) throw new Error('QuoteNumberVo: quote number is required');
  }
  getValue() {
    return this.value;
  }
}
