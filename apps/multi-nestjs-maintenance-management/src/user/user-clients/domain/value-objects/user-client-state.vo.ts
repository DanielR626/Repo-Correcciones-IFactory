export enum UserClientState {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

export class UserClientStateVo {
  constructor(public readonly value: UserClientState) {
    if (!Object.values(UserClientState).includes(value)) {
      throw new Error('ClientState is required and must be a valid state');
    }
  }

  static create(value: string) {
    if (!value) throw new Error('ClientState is required');
    return new UserClientStateVo(value as UserClientState);
  }

  getValue() {
    return this.value;
  }
}
