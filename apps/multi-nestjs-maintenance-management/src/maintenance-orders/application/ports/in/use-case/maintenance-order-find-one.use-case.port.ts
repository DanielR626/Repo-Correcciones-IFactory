import { MaintenanceOrderResponseDto } from '../../out/dtos/maintenence-order.response.dto';

export interface MaintenanceOrdersFindOneUseCasePort {
  execute(id: string): Promise<MaintenanceOrderResponseDto>;
}

export const MAINTENANCE_ORDERS_FIND_ONE_USE_CASE_PORT = Symbol('MaintenanceOrdersFindOneUseCasePort');
