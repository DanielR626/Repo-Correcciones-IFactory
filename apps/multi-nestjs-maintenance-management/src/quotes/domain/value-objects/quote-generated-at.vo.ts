export class QuoteGeneratedAtVo {
  constructor(private readonly value: Date | undefined | null) {}
  getValue() {
    return this.value;
  }
}
