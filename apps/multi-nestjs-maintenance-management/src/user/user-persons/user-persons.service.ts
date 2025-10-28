import { Injectable } from '@nestjs/common';
import { CreateUserPersonDto } from './application/ports/out/dtos/user-person-create.dto';


@Injectable()
export class UserPersonsService {
  create(createUserPersonDto: CreateUserPersonDto) {
    return 'This action adds a new userPerson';
  }

  findAll() {
    return `This action returns all userPersons`;
  }

  findOne(id: string) {
    return `This action returns a #${id} userPerson`;
  }



  remove(id: string) {
    return `This action removes a #${id} userPerson`;
  }
}
