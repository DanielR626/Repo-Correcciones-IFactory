import { MaintenanceOrderResponseDto } from '../../out/dtos/maintenence-order.response.dto';
import { MaintenanceOrdersUpdateRequestDto } from '../dtos/maintenance-order-update.request.dto';

export interface MaintenanceOrdersUpdateUseCasePort {
  execute(id: string, payload: MaintenanceOrdersUpdateRequestDto): Promise<MaintenanceOrderResponseDto>;
}

export const MAINTENANCE_ORDERS_UPDATE_USE_CASE_PORT = Symbol('MaintenanceOrdersUpdateUseCasePort');
