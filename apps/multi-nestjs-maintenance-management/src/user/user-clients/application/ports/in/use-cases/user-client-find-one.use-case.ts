import { UserClientResponseDto } from '../../out/dtos/user-client.response.dto';

export interface UserClientsFindOneUseCasePort {
  execute(id: string): Promise<UserClientResponseDto>;
}
export const USER_CLIENTS_FIND_ONE_USE_CASE_PORT = Symbol('UserClientsFindOneUseCasePort');
