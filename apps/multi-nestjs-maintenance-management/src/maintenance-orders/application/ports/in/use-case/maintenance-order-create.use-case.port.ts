import { MaintenanceOrderCreateRequestDto } from '../dtos/maintenance-order-create.request.dto';
import { MaintenanceOrderResponseDto } from '../../out/dtos/maintenence-order.response.dto';

export interface MaintenanceOrdersCreateUseCasePort {
  execute(payload: MaintenanceOrderCreateRequestDto): Promise<MaintenanceOrderResponseDto>;
}

export const MAINTENANCE_ORDERS_CREATE_USE_CASE_PORT = Symbol('MaintenanceOrdersCreateUseCasePort');
