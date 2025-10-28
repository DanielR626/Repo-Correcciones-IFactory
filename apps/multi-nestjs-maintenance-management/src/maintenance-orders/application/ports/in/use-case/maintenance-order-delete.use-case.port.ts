import { MaintenanceOrderResponseDto } from '../../out/dtos/maintenence-order.response.dto';

export interface MaintenanceOrdersDeleteUseCasePort {
  execute(id: string): Promise<MaintenanceOrderResponseDto>;
}

export const MAINTENANCE_ORDERS_DELETE_USE_CASE_PORT = Symbol('MaintenanceOrdersDeleteUseCasePort');
