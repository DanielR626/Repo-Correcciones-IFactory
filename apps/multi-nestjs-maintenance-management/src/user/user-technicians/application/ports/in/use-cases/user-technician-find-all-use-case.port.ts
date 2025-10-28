import { UserTechnicianResponseDto } from '../../out/dtos/user-technician-response.dto';

export interface UserTechnicianFindAllUseCasePort {
  execute(): Promise<UserTechnicianResponseDto[]>;
}

export const USER_TECHNICIAN_FIND_ALL_USE_CASE_PORT = Symbol('UserTechnicianFindAllUseCasePort');
