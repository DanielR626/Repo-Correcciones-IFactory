export class QuoteRespondedAtVo {
  constructor(private readonly value: Date | undefined | null) {}
  getValue() {
    return this.value;
  }
}
