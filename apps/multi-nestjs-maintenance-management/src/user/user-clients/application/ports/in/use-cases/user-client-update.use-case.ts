import { UserClientUpdateRequestDto } from '../dtos/user-client-update.request.dto';
import { UserClientResponseDto } from '../../out/dtos/user-client.response.dto';

export interface UserClientUpdateUseCasePort {
  execute(id: string, payload: UserClientUpdateRequestDto): Promise<UserClientResponseDto>;
}
export const USER_CLIENTS_UPDATE_USE_CASE_PORT = Symbol('UserClientsUpdateUseCasePort');
