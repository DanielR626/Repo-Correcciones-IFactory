export class QuoteSubtotalVo {
  constructor(private readonly value: number) {
    if (typeof value !== 'number' || Number.isNaN(value)) throw new Error('QuoteSubtotalVo: invalid subtotal');
  }
  getValue() {
    return this.value;
  }
}
