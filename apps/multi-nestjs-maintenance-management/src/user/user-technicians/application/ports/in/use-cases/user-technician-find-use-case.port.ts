import { UserTechnicianResponseDto } from '../../out/dtos/user-technician-response.dto';

export interface UserTechnicianFindUseCasePort {
  execute(id: string): Promise<UserTechnicianResponseDto>;
}

export const USER_TECHNICIAN_FIND_USE_CASE_PORT = Symbol('UserTechnicianFindUseCasePort');
