import { Injectable } from '@nestjs/common';
import { MaintenanceOrderCreateRequestDto } from './application/ports/in';


@Injectable()
export class MaintenanceOrdersService {
  create(createMaintenanceOrderDto: MaintenanceOrderCreateRequestDto) {
    return 'This action adds a new maintenanceOrder';
  }

  findAll() {
    return `This action returns all maintenanceOrders`;
  }

  findOne(id: number) {
    return `This action returns a #${id} maintenanceOrder`;
  }



  remove(id: number) {
    return `This action removes a #${id} maintenanceOrder`;
  }
}
