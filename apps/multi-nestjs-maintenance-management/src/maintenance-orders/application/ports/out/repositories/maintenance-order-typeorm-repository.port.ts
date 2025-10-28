import { MaintenanceOrderTypeormEntity } from '../../../../infrastructure/adapters/out/database/typeorm/entities/maintenance-order.typeorm.entity';
import { MaintenanceOrderFilterRequestDto } from '../../in';


export interface MaintenanceOrderTypeOrmRepositoryPort {
  save(maintenanceOrder: MaintenanceOrderTypeormEntity): Promise<MaintenanceOrderTypeormEntity>;
  findById(id: string): Promise<MaintenanceOrderTypeormEntity | null>;
  find(filters?: MaintenanceOrderFilterRequestDto): Promise<{ items: MaintenanceOrderTypeormEntity[]; total: number }>;
}

export const MAINTENANCE_ORDER_TYPEORM_REPOSITORY_PORT = Symbol('MaintenanceOrderTypeOrmRepositoryPort');
