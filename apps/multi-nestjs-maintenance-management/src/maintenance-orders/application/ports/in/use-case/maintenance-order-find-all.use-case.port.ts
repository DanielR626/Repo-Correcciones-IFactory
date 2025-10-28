import { MaintenanceOrderResponseDto } from '../../out/dtos/maintenence-order.response.dto';

export interface MaintenanceOrdersFindAllUseCasePort {
  execute(): Promise<MaintenanceOrderResponseDto[]>;
}

export const MAINTENANCE_ORDERS_FIND_ALL_USE_CASE_PORT = Symbol('MaintenanceOrdersFindAllUseCasePort');
