import { UserTechnicianUpdateRequestDto } from '../in/dtos';
import { UserTechnicianResponseDto } from '../out/dtos/user-technician-response.dto';
import { UserTechnicianUpdateUseCasePort } from '../in/use-cases';
import type UserTechnicianServicePort from '../out/services/user-technician.service.port';

export class UserTechnicianUpdateUseCase implements UserTechnicianUpdateUseCasePort {
  constructor(
    private readonly userTechnicianService: UserTechnicianServicePort,
  ) {}

  async execute(id: number, payload: UserTechnicianUpdateRequestDto): Promise<UserTechnicianResponseDto> {
    return this.userTechnicianService.update(id, payload);
  }
}
