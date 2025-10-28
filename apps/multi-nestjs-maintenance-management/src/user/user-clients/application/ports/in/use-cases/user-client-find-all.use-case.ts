import { UserClientResponseDto } from '../../out/dtos/user-client.response.dto';

export interface UserClientFindAllUseCasePort {
  execute(): Promise<UserClientResponseDto[]>;
}
export const USER_CLIENTS_FIND_ALL_USE_CASE_PORT = Symbol('UserClientsFindAllUseCasePort');
