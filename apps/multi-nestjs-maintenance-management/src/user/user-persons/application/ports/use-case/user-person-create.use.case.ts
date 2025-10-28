import { Injectable, Inject, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { CreateUserPersonRequestDto } from '../in/dtos/user-person-create.requests.dto';
import { CreateUserPersonDto } from '../out/dtos/user-person-create.dto';
import { USER_PERSON_SERVICE_PORT, CREATE_USER_PERSON_USE_CASE_PORT } from './index';
import type { UserPersonServicePort } from '../out/services/user-person.service.port';

@Injectable()
export class CreateUserPersonUseCase implements ICreateUserPersonUseCase {
    constructor(
        @Inject(USER_PERSON_SERVICE_PORT)
        private readonly userPersonService: UserPersonServicePort,
    ) {}

    async execute(payload: CreateUserPersonRequestDto): Promise<CreateUserPersonDto> {
        if (!payload.name || !payload.documentNumber || !payload.email) {
            throw new BadRequestException('Missing required fields: name, documentNumber, email');
        }
        try {
            return await this.userPersonService.create(payload);
        } catch (error) {
            throw new InternalServerErrorException('Error creating user person: ' + (error?.message || error));
        }
    }
}

export interface ICreateUserPersonUseCase {
    execute(payload: CreateUserPersonRequestDto): Promise<CreateUserPersonDto>;
}