import { Module } from '@nestjs/common';
import { UserTechniciansService } from './user-technicians.service';
import { UserTechniciansController } from './user-technicians.controller';

@Module({
  controllers: [UserTechniciansController],
  providers: [UserTechniciansService],
})
export class UserTechniciansModule {}
