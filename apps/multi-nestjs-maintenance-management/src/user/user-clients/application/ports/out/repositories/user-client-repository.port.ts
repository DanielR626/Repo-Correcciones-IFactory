import { UserClient } from '../../../../domain/entities';
import { UserClientFilterDto } from '../../in/dtos/user-client-filter.dto';

export interface UserClientRepositoryPort {
  create(userClient: UserClient): Promise<UserClient>;
  findById(id: string): Promise<UserClient | null>;
  getAll(filters: UserClientFilterDto): Promise<UserClient[]>;
  update(id: string, userClient: UserClient): Promise<UserClient>;
  delete(id: string): Promise<void>;
  
  // 🎯 Nuevo método para validar la unicidad sin mapear entidades completas
  existsByClientCode(clientCode: string): Promise<boolean>; 
}

export const USER_CLIENT_REPOSITORY_PORT = Symbol('UserClientRepositoryPort');