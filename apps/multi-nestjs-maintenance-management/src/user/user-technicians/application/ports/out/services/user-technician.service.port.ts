import { UserTechnicianCreateRequestDto } from '../../in/dtos/user-technician-create-request.dto';
import { UserTechnicianUpdateRequestDto } from '../../in/dtos/user-technician-update-request.dto';
import { UserTechnicianResponseDto } from '../dtos/user-technician-response.dto';

export default interface UserTechnicianServicePort {
  create(payload: UserTechnicianCreateRequestDto): Promise<UserTechnicianResponseDto>;
  update(id: number, payload: UserTechnicianUpdateRequestDto): Promise<UserTechnicianResponseDto>;
  // Puedes agregar otros métodos como find, findAll, delete, etc.
}
