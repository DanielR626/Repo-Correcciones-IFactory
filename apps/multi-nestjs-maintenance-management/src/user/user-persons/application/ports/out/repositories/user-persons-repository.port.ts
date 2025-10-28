import { UserPerson } from '../../../../domain/entities';
import { UserPersonFilterDto } from '../../in';

export interface UserPersonsRepositoryPort {
  create(userPerson: UserPerson): Promise<UserPerson>;
  getAll(filters: UserPersonFilterDto): Promise<UserPerson[]>;
  delete(id: string): Promise<UserPerson>;
}

export const USER_PERSONS_REPOSITORY_PORT = Symbol('UserPersonsRepositoryPort');
