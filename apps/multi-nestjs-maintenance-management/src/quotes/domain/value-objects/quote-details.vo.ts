export class QuoteDetailsVo {
  constructor(private readonly value: any[]) {
    if (!Array.isArray(value)) throw new Error('QuoteDetailsVo: details must be an array');
  }
  getValue() {
    return this.value;
  }
}
