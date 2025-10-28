import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QuotesModule } from './quotes/quotes.module';
import { UserTechniciansModule } from './user/user-technicians/user-technicians.module';
import { UserClientsModule } from './user/user-clients/user-clients.module';
import { UserPersonsModule } from './user/user-persons/user-persons.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MaintenanceOrdersModule } from './maintenance-orders/maintenance-orders.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env', 
    }),

 
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        console.log('Database Configuration:');
        console.log('Host:', config.get<string>('DB_HOST'));
        console.log('Port:', config.get<string>('DB_PORT'));
        console.log('Username:', config.get<string>('DB_USERNAME'));
        console.log('Database:', config.get<string>('DB_NAME'));
        console.log('Password length:', config.get<string>('DB_PASSWORD')?.length);

        return {
          type: 'postgres',
          host: config.get<string>('DB_HOST'),
          port: parseInt(config.get<string>('DB_PORT') ?? '5432', 10),
          username: config.get<string>('DB_USERNAME'),
          password: config.get<string>('DB_PASSWORD'),
          database: config.get<string>('DB_NAME'),
          autoLoadEntities: true,
          synchronize: config.get<string>('NODE_ENV') === 'development',
          logging: config.get<string>('TYPEORM_LOGGING') === 'true',
          uuidExtension: 'pgcrypto',
          ssl: config.get<string>('NODE_ENV') === 'production',
          extra: {
            connectionTimeoutMillis: 30000,
            idleTimeoutMillis: 30000,
          },
        };
      },
    }),


    UserTechniciansModule,
    UserClientsModule,
    UserPersonsModule,
    MaintenanceOrdersModule,
    QuotesModule, 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
