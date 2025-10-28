import { Injectable } from '@nestjs/common';
import { UserClientCreateRequestDto } from './application/ports/in/dtos/user-client-create.request.dto';


@Injectable()
export class UserClientsService {
  create(createUserClientDto: UserClientCreateRequestDto) {
    return 'This action adds a new userClient';
  }

  findAll() {
    return `This action returns all userClients`;
  }

  findOne(id: string) {
    return `This action returns a #${id} userClient`;
  }



  remove(id: string) {
    return `This action removes a #${id} userClient`;
  }
}
