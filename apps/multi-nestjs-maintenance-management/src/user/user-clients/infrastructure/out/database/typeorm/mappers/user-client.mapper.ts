import { UserClient } from 'apps/multi-nestjs-maintenance-management/src/user/user-clients/domain/entities';
import { UserClientTypeormEntity } from '../entities';
import { UserClientAddressVo, UserClientCodeVo, UserClientCreatedAtVo, UserClientEmailVo, UserClientIdVo, UserClientNameVo, UserClientObservationsVo, UserClientPersonIdVo, UserClientPhoneVo, UserClientState, UserClientStateVo, UserClientUpdatedAtVo } from 'apps/multi-nestjs-maintenance-management/src/user/user-clients/domain/value-objects';

export class UserClientMapper {
    static toDomain(entity: UserClientTypeormEntity): UserClient {
        if (!entity) {
            throw new Error('Cannot map null entity to domain');
        }

        const observations = entity.observations || '';
        const status = entity.status as UserClientState || UserClientState.ACTIVE;
        const personId = entity.person?.id || 0;

        // Get contact data from person relationship
        const name = entity.person?.name || '';
        const email = entity.person?.email || '';
        const phone = entity.person?.phone || '';
        const address = entity.person?.address || '';

        return new UserClient(
            new UserClientIdVo(entity.id),
            new UserClientNameVo(name),
            new UserClientEmailVo(email),
            new UserClientPhoneVo(phone),
            new UserClientAddressVo(address),
            new UserClientCodeVo(entity.clientCode),
            new UserClientStateVo(status),
            new UserClientObservationsVo(observations),
            UserClientCreatedAtVo.create(entity.createdAt),
            UserClientUpdatedAtVo.create(entity.updatedAt),
            new UserClientPersonIdVo(personId),
        );
    }

    static toTypeorm(domain: UserClient): UserClientTypeormEntity {
        if (!domain) {
            throw new Error('Cannot map null domain to TypeORM entity');
        }

        const entity = new UserClientTypeormEntity();

        entity.id = domain.getId();
        entity.clientCode = domain.getClientCode();
        entity.status = domain.getStatus();
        entity.observations = domain.getObservations();
        entity.createdAt = domain.getCreatedAt();
        entity.updatedAt = domain.getUpdatedAt();

        // Map person relationship
        const personId = domain.getPersonId();
        if (personId && personId !== 0) {
            entity.person = { id: personId } as any;
        }

        return entity;
    }
}