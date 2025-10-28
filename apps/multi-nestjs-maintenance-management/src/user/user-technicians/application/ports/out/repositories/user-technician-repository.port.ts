import { UserTechnicianTypeormEntity } from '../../../../domain/entities/user-technician.entity';
import { UserTechnicianFilterDto } from '../../in/dtos';

export interface UserTechnicianRepositoryPort {
  create(userTechnician: UserTechnicianTypeormEntity): Promise<UserTechnicianTypeormEntity>;
  getAll(filters: UserTechnicianFilterDto): Promise<{ items: UserTechnicianTypeormEntity[]; total: number }>;
  delete(id: string): Promise<UserTechnicianTypeormEntity>;
}

export const USER_TECHNICIAN_REPOSITORY_PORT = Symbol('UserTechnicianRepositoryPort');
