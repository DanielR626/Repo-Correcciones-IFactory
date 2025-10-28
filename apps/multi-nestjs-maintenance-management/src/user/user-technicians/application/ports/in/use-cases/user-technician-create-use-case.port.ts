import { UserTechnicianResponseDto } from '../../out/dtos/user-technician-response.dto';
import { UserTechnicianCreateRequestDto } from '../dtos/user-technician-create-request.dto';

export interface UserTechnicianCreateUseCasePort {
  execute(payload: UserTechnicianCreateRequestDto): Promise<UserTechnicianResponseDto>;
}

export const USER_TECHNICIAN_CREATE_USE_CASE_PORT = Symbol('UserTechnicianCreateUseCasePort');
