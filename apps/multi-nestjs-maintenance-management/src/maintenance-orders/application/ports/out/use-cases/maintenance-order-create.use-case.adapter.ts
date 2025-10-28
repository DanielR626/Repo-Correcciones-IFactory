import { MaintenanceOrderCreateRequestDto } from '../../in/dtos/maintenance-order-create.request.dto';
import { MaintenanceOrdersCreateUseCasePort } from '../../in/use-case';
import { MaintenanceOrderResponseDto } from '../dtos/maintenence-order.response.dto';
import { MaintenanceOrderServicePort } from '../services/maintenance-order.service.port';

export class MaintenanceOrdersCreateUseCaseAdapter implements MaintenanceOrdersCreateUseCasePort {
  constructor(
    private readonly maintenanceOrderService: MaintenanceOrderServicePort,
  ) {}

  async execute(payload: MaintenanceOrderCreateRequestDto): Promise<MaintenanceOrderResponseDto> {
    return this.maintenanceOrderService.create(payload);
  }
}
