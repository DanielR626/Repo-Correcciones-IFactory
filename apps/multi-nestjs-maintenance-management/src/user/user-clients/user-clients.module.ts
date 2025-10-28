import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserClientsService } from './user-clients.service';
import { UserClientsController } from './user-clients.controller';


import { UserClientTypeOrmRepository } from './infrastructure/out/repositories/user-client.typeorm.repository';
import { UserClientRepository } from './infrastructure/out/repositories/user-client-repository';
import { USER_CLIENT_TYPEORM_REPOSITORY_PORT, USER_CLIENT_REPOSITORY_PORT } from './application/ports/out/repositories';

// Entidades relacionadas necesarias para resolver las relaciones
import { MaintenanceOrderTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/maintenance-orders/infrastructure/adapters/out/database/typeorm/entities/maintenance-order.typeorm.entity';
import { UserTechnicianTypeormEntity } from '../user-technicians/domain/entities/user-technician.entity';
import { UserPersonTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/user/user-persons/infrastructure/adapters/out/database/typeorm/entities/user-person.typeorm.entity';
import { UserClientTypeormEntity } from './infrastructure/out/database/typeorm/entities/user-client.typeorm.entity';
import { UserClientCreateUseCaseAdapter } from './application/ports/use-case/user-client-create.use-case';
import { USER_CLIENTS_CREATE_USE_CASE_PORT } from './application/ports/in/use-cases/user-client-create.use-case';
import { Quote } from 'apps/multi-nestjs-maintenance-management/src/quotes/infrastructure/adapters/out/database/typeorm/entities/quotes.typeorm.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserClientTypeormEntity,
      MaintenanceOrderTypeormEntity,
      Quote,
      UserTechnicianTypeormEntity,
      UserPersonTypeormEntity,
    ]),
  ],
  controllers: [UserClientsController],
  providers: [
    UserClientsService,
    { provide: USER_CLIENT_TYPEORM_REPOSITORY_PORT, useClass: UserClientTypeOrmRepository },
    { provide: USER_CLIENT_REPOSITORY_PORT, useClass: UserClientRepository },
    { provide: USER_CLIENTS_CREATE_USE_CASE_PORT, useClass: UserClientCreateUseCaseAdapter },
  ],
  exports: [USER_CLIENT_TYPEORM_REPOSITORY_PORT, USER_CLIENT_REPOSITORY_PORT],
})
export class UserClientsModule {}
