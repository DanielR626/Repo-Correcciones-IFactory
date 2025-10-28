import { UserTechnicianTypeormEntity } from '../../../../domain/entities/user-technician.entity';
import { UserTechnicianFilterDto } from '../../in/dtos';

export interface UserTechnicianTypeOrmRepositoryPort {
  save(userTechnician: UserTechnicianTypeormEntity): Promise<UserTechnicianTypeormEntity>;
  findById(id: string): Promise<UserTechnicianTypeormEntity | null>;
  find(filters: UserTechnicianFilterDto): Promise<{ items: UserTechnicianTypeormEntity[]; total: number }>;
}

export const USER_TECHNICIAN_TYPEORM_REPOSITORY_PORT = Symbol('UserTechnicianTypeOrmRepositoryPort');
