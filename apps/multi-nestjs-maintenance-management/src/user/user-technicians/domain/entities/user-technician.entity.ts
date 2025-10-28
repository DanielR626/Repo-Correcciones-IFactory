import {
  UserTechnicianIdVo,
  UserTechnicianSpecialtyVo,
  UserTechnicianStatusVo,
  UserTechnicianCreatedAtVo,
  UserTechnicianUpdatedAtVo,
  UserTechnicianPersonIdVo,
} from '../value-objects';

/**
 * UserTechnician domain entity
 * Pure domain model without ORM decorators
 */
export class UserTechnician {
  constructor(
    private readonly id: UserTechnicianIdVo,
    private readonly specialty: UserTechnicianSpecialtyVo,
    private readonly status: UserTechnicianStatusVo,
    private readonly createdAt: UserTechnicianCreatedAtVo,
    private readonly updatedAt: UserTechnicianUpdatedAtVo,
    private readonly personId: UserTechnicianPersonIdVo,
  ) {}

  getId(): string {
    return this.id.getValue();
  }

  getSpecialty(): string {
    return this.specialty.getValue();
  }

  getStatus(): string {
    return this.status.getValue();
  }

  getCreatedAt(): Date {
    return this.createdAt.getValue();
  }

  getUpdatedAt(): Date {
    return this.updatedAt.getValue();
  }

  getPersonId(): number {
    return this.personId.getValue();
  }

  toPrimitives() {
    return {
      id: this.getId(),
      specialty: this.getSpecialty(),
      status: this.getStatus(),
      createdAt: this.getCreatedAt(),
      updatedAt: this.getUpdatedAt(),
      personId: this.getPersonId(),
    };
  }
}
