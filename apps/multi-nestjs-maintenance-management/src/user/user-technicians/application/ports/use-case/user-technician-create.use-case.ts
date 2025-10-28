import { UserTechnicianCreateRequestDto } from '../in/dtos/user-technician-create-request.dto';
import { UserTechnicianResponseDto } from '../out/dtos/user-technician-response.dto';
import type UserTechnicianServicePort from '../out/services/user-technician.service.port';


export class UserTechnicianCreateUseCase implements UserTechnicianCreateUseCasePort {
    constructor(
        private readonly userTechnicianService: UserTechnicianServicePort,
    ) {}

    async execute(payload: UserTechnicianCreateRequestDto): Promise<UserTechnicianResponseDto> {
        return this.userTechnicianService.create(payload);
    }
}

export interface UserTechnicianCreateUseCasePort {
    execute(payload: UserTechnicianCreateRequestDto): Promise<UserTechnicianResponseDto>;
}
