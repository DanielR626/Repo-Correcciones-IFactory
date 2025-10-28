import { UserPerson } from '../../../../domain/entities';

export interface UserPersonsTypeOrmRepositoryPort {
  save(userPerson: UserPerson): Promise<UserPerson>;
  findById(id: string): Promise<UserPerson | null>;
}

export const USER_PERSONS_TYPEORM_REPOSITORY_PORT = Symbol('UserPersonsTypeOrmRepositoryPort');
