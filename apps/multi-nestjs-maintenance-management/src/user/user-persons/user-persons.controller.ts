import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UserPersonsService } from './user-persons.service';
import { CreateUserPersonDto } from './application/ports/out/dtos/user-person-create.dto';



@Controller('user-persons')
export class UserPersonsController {
  constructor(private readonly userPersonsService: UserPersonsService) {}

  @Post()
  create(@Body() createUserPersonDto: CreateUserPersonDto) {
    return this.userPersonsService.create(createUserPersonDto);
  }

  @Get()
  findAll() {
    return this.userPersonsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userPersonsService.findOne(id);
  }



  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userPersonsService.remove(id);
  }
}
