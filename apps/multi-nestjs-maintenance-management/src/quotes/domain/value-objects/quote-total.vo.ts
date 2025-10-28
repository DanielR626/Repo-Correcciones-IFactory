export class QuoteTotalVo {
  constructor(private readonly value: number) {
    if (typeof value !== 'number' || Number.isNaN(value)) throw new Error('QuoteTotalVo: invalid total');
  }
  getValue() {
    return this.value;
  }
}
