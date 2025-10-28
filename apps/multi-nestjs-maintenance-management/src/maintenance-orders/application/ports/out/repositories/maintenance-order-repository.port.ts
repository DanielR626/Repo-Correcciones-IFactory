import { MaintenanceOrder } from '../../../../domain/entities/maintenance-order.entity';
import { MaintenanceOrderFilterRequestDto } from '../../in';


export interface MaintenanceOrderRepositoryPort {
  create(maintenanceOrder: MaintenanceOrder): Promise<MaintenanceOrder>;
  findById(id: string): Promise<MaintenanceOrder | null>;
  findAll(filters?: MaintenanceOrderFilterRequestDto): Promise<{ items: MaintenanceOrder[]; total: number }>;
  delete(id: string): Promise<void>;
}

export const MAINTENANCE_ORDER_REPOSITORY_PORT = Symbol('MaintenanceOrderRepositoryPort');
