import { BadRequestException, Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import { USER_PERSON_SERVICE_PORT } from ".";
import { UpdateUserPersonRequestDto } from "../in";
import type { UserPersonServicePort } from "../out/services/user-person.service.port";
import { UserPersonResponseDto } from "../out/dtos";



@Injectable()
export class UpdateUserPersonUseCase implements IUpdateUserPersonUseCase {
    constructor(
        @Inject(USER_PERSON_SERVICE_PORT)
    private readonly userPersonService: UserPersonServicePort,
    ) {}

    async execute(id: string, payload: UpdateUserPersonRequestDto): Promise<UserPersonResponseDto> {
        if (!id || !payload.name || !payload.documentNumber || !payload.email) {
            throw new BadRequestException('Missing required fields: id, name, documentNumber, email');
        }
        try {
            return await this.userPersonService.update(id, payload);
        } catch (error) {
            throw new InternalServerErrorException('Error updating user person: ' + (error?.message || error));
        }
    }
}

export interface IUpdateUserPersonUseCase {
    execute(id: string, payload: UpdateUserPersonRequestDto): Promise<UserPersonResponseDto>;
}