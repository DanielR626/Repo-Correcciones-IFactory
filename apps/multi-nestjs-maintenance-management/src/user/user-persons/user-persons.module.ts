import { Module } from '@nestjs/common';
import { UserPersonsService } from './user-persons.service';
import { UserPersonsController } from './user-persons.controller';

@Module({
  controllers: [UserPersonsController],
  providers: [UserPersonsService],
})
export class UserPersonsModule {}
