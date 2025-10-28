import { UserTechnicianUpdateRequestDto } from '../dtos/user-technician-update-request.dto';
import { UserTechnicianResponseDto } from '../../out/dtos/user-technician-response.dto';

export interface UserTechnicianUpdateUseCasePort {
  execute(id: number, payload: UserTechnicianUpdateRequestDto): Promise<UserTechnicianResponseDto>;
}

export const USER_TECHNICIAN_UPDATE_USE_CASE_PORT = Symbol('UserTechnicianUpdateUseCasePort');
