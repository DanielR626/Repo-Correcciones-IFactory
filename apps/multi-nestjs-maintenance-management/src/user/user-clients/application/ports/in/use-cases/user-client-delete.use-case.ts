import { UserClientResponseDto } from '../../out/dtos/user-client.response.dto';

export interface UserClientsDeleteUseCasePort {
  execute(id: string): Promise<UserClientResponseDto>;
}
export const USER_CLIENTS_DELETE_USE_CASE_PORT = Symbol('UserClientsDeleteUseCasePort');
