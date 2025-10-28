export class QuoteOrderVo {
  constructor(private readonly value: any) {
    if (!value) throw new Error('QuoteOrderVo: order is required');
  }
  getValue() {
    return this.value;
  }
}
