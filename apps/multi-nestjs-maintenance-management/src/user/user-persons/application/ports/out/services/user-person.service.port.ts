import { CreateUserPersonRequestDto } from '../../in/dtos/user-person-create.requests.dto';
import { UpdateUserPersonRequestDto } from '../../in/dtos/user-person-update.requests.dto';
import { CreateUserPersonDto } from '../dtos/user-person-create.dto';
import { UserPersonResponseDto } from '../dtos/user-person-response.dto';

export interface UserPersonServicePort {
  create(payload: CreateUserPersonRequestDto): Promise<CreateUserPersonDto>;
  update(id: string, payload: UpdateUserPersonRequestDto): Promise<UserPersonResponseDto>;
}
