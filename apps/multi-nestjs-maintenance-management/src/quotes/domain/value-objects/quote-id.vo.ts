export class QuoteIdVo {
  constructor(private readonly value: number | string) {
    if (value === undefined || value === null) throw new Error('QuoteIdVo: id is required');
  }
  getValue() {
    return this.value;
  }
}
