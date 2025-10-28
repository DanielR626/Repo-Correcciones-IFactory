import { MaintenanceOrdersUpdateRequestDto } from '../../in/dtos/maintenance-order-update.request.dto';
import { MaintenanceOrdersUpdateUseCasePort } from '../../in/use-case/maintenance-order-update.use-case.port';
import { MaintenanceOrderResponseDto } from '../dtos/maintenence-order.response.dto';
import { MaintenanceOrderServicePort } from '../services/maintenance-order.service.port';

export class MaintenanceOrdersUpdateUseCaseAdapter implements MaintenanceOrdersUpdateUseCasePort {
  constructor(
    private readonly maintenanceOrderService: MaintenanceOrderServicePort,
  ) {}

  async execute(id: string, payload: MaintenanceOrdersUpdateRequestDto): Promise<MaintenanceOrderResponseDto> {
    return this.maintenanceOrderService.update(id, payload as Partial<MaintenanceOrdersUpdateRequestDto>);
  }
}
