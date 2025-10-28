import { Injectable, Inject, Logger, ConflictException } from '@nestjs/common';
import { UserClientCreateRequestDto } from '../in/dtos/user-client-create.request.dto';
import { UserClientResponseDto } from '../out/dtos/user-client.response.dto';
import { UserClientCreateUseCasePort } from '../in/use-cases/user-client-create.use-case';
import type { UserClientRepositoryPort } from '../out/repositories';
import { USER_CLIENT_REPOSITORY_PORT } from '../out/repositories';
import {
    UserClient,
} from '../../../domain/entities';
import {
    UserClientIdVo,
    UserClientCodeVo,
    UserClientStateVo,
    UserClientObservationsVo,
    UserClientPersonIdVo,
    UserClientCreatedAtVo,
    UserClientUpdatedAtVo,
    UserClientNameVo,
    UserClientEmailVo,
    UserClientAddressVo,
} from '../../../domain/value-objects';
import { v4 as uuidv4 } from 'uuid';
import { UserClientState } from '../../../domain/value-objects/user-client-state.vo';
import { UserClientPhoneVo } from '../../../domain/value-objects/user-client-phone.vo';

@Injectable()
export class UserClientCreateUseCaseAdapter implements UserClientCreateUseCasePort {
    private readonly logger = new Logger(UserClientCreateUseCaseAdapter.name);

    constructor(
        @Inject(USER_CLIENT_REPOSITORY_PORT)
        private readonly userClientRepository: UserClientRepositoryPort,
    ) { }

    async execute(payload: UserClientCreateRequestDto): Promise<UserClientResponseDto> {
        this.logger.log(`Creating user client with code: ${payload.clientCode}`);

        try {
            
            await this.validateBusinessRules(payload);

            const newClientId = uuidv4();
            const now = new Date();

            const userClient = new UserClient(
                UserClientIdVo.create(newClientId),
                UserClientNameVo.create(payload.name),
                UserClientEmailVo.create(payload.email || ''),
                UserClientPhoneVo.create(payload.phone || ''),
                UserClientAddressVo.create(payload.address || ''),
                UserClientCodeVo.create(payload.clientCode),
                UserClientStateVo.create(payload.state || UserClientState.ACTIVE),
                UserClientObservationsVo.create(payload.observations || ''),
                UserClientCreatedAtVo.create(now),
                UserClientUpdatedAtVo.create(now),
                new UserClientPersonIdVo(payload.personId)
            );

            const saved = await this.userClientRepository.create(userClient);
            this.logger.log(`UserClient created: ${saved.getId()}`);

            return this.toResponse(saved);
        } catch (error) {
            this.logger.error(`Failed to create UserClient: ${error.message}`, error.stack);
            throw error;
        }
    }

    private async validateBusinessRules(payload: UserClientCreateRequestDto) {
        const exists = await this.userClientRepository.existsByClientCode(payload.clientCode);

        if (exists) {
            throw new ConflictException(`A user client with clientCode ${payload.clientCode} already exists`);
        }
    }

    private toResponse(userClient: UserClient): UserClientResponseDto {
        return {
            id: userClient.getId(),
            name: userClient.getName(),
            email: userClient.getEmail(),
            phone: userClient.getPhone(),
            address: userClient.getAddress(),
            clientCode: userClient.getClientCode(),
            state: userClient.getStatus(), 
            observations: userClient.getObservations(),
            personId: userClient.getPersonId(),
            createdAt: userClient.getCreatedAt(),
            updatedAt: userClient.getUpdatedAt(),
        } as UserClientResponseDto;
    }
}