import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserPersonTypeormEntity } from './user-persons/infrastructure/adapters/out/database';
import { UserTechnicianTypeormEntity } from './user-technicians/domain/entities';
import { MaintenanceOrderTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/maintenance-orders/infrastructure/adapters/out/database/typeorm/entities/maintenance-order.typeorm.entity';
import { Quote } from 'apps/multi-nestjs-maintenance-management/src/quotes/infrastructure/adapters/out/database/typeorm/entities/quotes.typeorm.entity';
import { UserClientTypeormEntity } from './user-clients/infrastructure/out/database/typeorm/entities';



@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST') || configService.get('HOST'), 
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'), 
        entities: [              
          UserPersonTypeormEntity,            
          UserClientTypeormEntity,            
          UserTechnicianTypeormEntity,
          MaintenanceOrderTypeormEntity,
          Quote,

        ],
        synchronize: configService.get('NODE_ENV') === 'development',
        logging: configService.get('NODE_ENV') === 'development', 
      }),
      inject: [ConfigService],
    })
  ]
})
export class TypeOrmDatabaseModule { }
