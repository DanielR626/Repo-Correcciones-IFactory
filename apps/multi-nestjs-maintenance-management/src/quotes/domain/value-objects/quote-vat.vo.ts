export class QuoteVatVo {
  constructor(private readonly value: number) {
    if (typeof value !== 'number' || Number.isNaN(value)) throw new Error('QuoteVatVo: invalid vat');
  }
  getValue() {
    return this.value;
  }
}
