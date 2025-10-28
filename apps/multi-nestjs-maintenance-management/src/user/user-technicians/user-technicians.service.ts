import { Injectable } from '@nestjs/common';
import { UserTechnicianCreateRequestDto } from './application/ports/in';

@Injectable()
export class UserTechniciansService {
  create(createUserTechnicianDto: UserTechnicianCreateRequestDto) {
    return 'This action adds a new userTechnician';
  }

  findAll() {
    return `This action returns all userTechnicians`;
  }

  findOne(id: string) {
    return `This action returns a #${id} userTechnician`;
  }



  remove(id: string) {
    return `This action removes a #${id} userTechnician`;
  }
}
