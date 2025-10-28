import { UserClient } from '../../../../domain/entities';
import { UserClientFilterDto } from '../../in/dtos/user-client-filter.dto';

export interface UserClientTypeOrmRepositoryPort {
  save(userClient: UserClient): Promise<UserClient>;
  findById(id: string): Promise<UserClient | null>;
  find(filters: UserClientFilterDto): Promise<{ items: UserClient[]; total: number }>;
}

export const USER_CLIENT_TYPEORM_REPOSITORY_PORT = Symbol('UserClientTypeOrmRepositoryPort');
