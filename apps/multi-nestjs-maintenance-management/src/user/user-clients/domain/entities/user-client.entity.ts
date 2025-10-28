import {
  UserClientIdVo,
  UserClientCodeVo,
  UserClientStateVo,
  UserClientObservationsVo,
  UserClientPersonIdVo,
  UserClientCreatedAtVo,
  UserClientUpdatedAtVo,

} from '../value-objects';
import { UserClientAddressVo } from '../value-objects/user-client-address.vo';
import { UserClientEmailVo } from '../value-objects/user-client-email.vo';
import { UserClientNameVo } from '../value-objects/user-client-name.vo';
import { UserClientPhoneVo } from '../value-objects/user-client-phone.vo';

export class UserClient {
  constructor(
    private readonly id: UserClientIdVo,
    private readonly name: UserClientNameVo,
    private readonly email: UserClientEmailVo,
    private readonly phone: UserClientPhoneVo, 
    private readonly address: UserClientAddressVo,
    private readonly clientCode: UserClientCodeVo,
    private readonly status: UserClientStateVo,
    private readonly observations: UserClientObservationsVo,
    private readonly createdAt: UserClientCreatedAtVo,
    private readonly updatedAt: UserClientUpdatedAtVo,
    private readonly personId: UserClientPersonIdVo,
  ) {}

  getId() {
    return this.id.getValue();
  }

  getName() {
    return this.name.getValue();
  }

  getEmail() {
    return this.email.getValue();
  }

  getPhone() {
    return this.phone.getValue();
  }

  getAddress() {
    return this.address.getValue();
  }

  getClientCode() {
    return this.clientCode.getValue();
  }

  getStatus() {
    return this.status.getValue();
  }

  getObservations() {
    return this.observations.getValue();
  }

  getCreatedAt() {
    return this.createdAt.getValue();
  }

  getUpdatedAt() {
    return this.updatedAt.getValue();
  }

  getPersonId() {
    return this.personId.getValue();
  }

  toPrimitives() {
    return {
      id: this.getId(),
      name: this.getName(),
      email: this.getEmail(),
      phone: this.getPhone(),
      address: this.getAddress(),
      clientCode: this.getClientCode(),
      status: this.getStatus(),
      observations: this.getObservations(),
      createdAt: this.getCreatedAt(),
      updatedAt: this.getUpdatedAt(),
      personId: this.getPersonId(),
    };
  }
}
