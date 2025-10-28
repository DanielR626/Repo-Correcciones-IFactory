export class UserClientPersonIdVo {
  constructor(public readonly value: number) {
    if (!value || value === 0) {
      throw new Error('ClientPersonId cannot be empty or zero');
    }
    if (!Number.isInteger(value) || value < 1) {
      throw new Error('ClientPersonId must be a positive integer');
    }
  }

  getValue(): number {
    return this.value;
  }
}
