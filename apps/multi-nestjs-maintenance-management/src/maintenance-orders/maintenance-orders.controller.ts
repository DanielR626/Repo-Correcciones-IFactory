import { Controller } from "@nestjs/common";
import { MaintenanceOrdersService } from './maintenance-orders.service';



@Controller('maintenance-orders')
export class MaintenanceOrdersController {
  constructor(private readonly MaintenanceOrdersService: MaintenanceOrdersService) {}
}
