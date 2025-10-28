import { UserClientCreateRequestDto } from '../dtos/user-client-create.request.dto';
import { UserClientResponseDto } from '../../out/dtos/user-client.response.dto';

export interface UserClientCreateUseCasePort {
  execute(payload: UserClientCreateRequestDto): Promise<UserClientResponseDto>;
}
export const USER_CLIENTS_CREATE_USE_CASE_PORT = Symbol('UserClientsCreateUseCasePort');
