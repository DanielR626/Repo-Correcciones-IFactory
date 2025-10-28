import { MaintenanceOrder } from 'apps/multi-nestjs-maintenance-management/src/maintenance-orders/domain/entities/maintenance-order.entity';
import { MaintenanceOrderTypeormEntity } from '../entities/maintenance-order.typeorm.entity';
import {
  MaintenanceOrderIdVo,
  MaintenanceOrderEquipmentTypeVo,
  MaintenanceOrderBrandVo,
  MaintenanceOrderModelVo,
  MaintenanceOrderSerialNumberVo,
  MaintenanceOrderFailureDescriptionVo,
  MaintenanceOrderStateVo,
  MaintenanceOrderPriorityVo,
  MaintenanceOrderReceivedAtVo,
  MaintenanceOrderAssignedAtVo,
  MaintenanceOrderEstimatedDeliveryAtVo,
  MaintenanceOrderDeliveredAtVo,
  MaintenanceOrderObservationsVo,
  MaintenanceOrderClientIdVo,
  MaintenanceOrderTechnicianIdVo,
  MaintenanceOrderCreatedVo,
  MaintenanceOrderUpdatedVo,
} from 'apps/multi-nestjs-maintenance-management/src/maintenance-orders/domain/value-objects';

export class MaintenanceOrderMapper {
  static toDomain(entity: MaintenanceOrderTypeormEntity): MaintenanceOrder {
    if (!entity) {
      throw new Error('Cannot map null entity to domain');
    }

    return new MaintenanceOrder(
      MaintenanceOrderIdVo.create(entity.id),
      MaintenanceOrderEquipmentTypeVo.create(entity.equipmentType),
      MaintenanceOrderBrandVo.create(entity.brand),
      MaintenanceOrderModelVo.create(entity.model),
      MaintenanceOrderSerialNumberVo.create(entity.serialNumber),
      MaintenanceOrderFailureDescriptionVo.create(entity.failureDescription),
      MaintenanceOrderStateVo.create(entity.state),
      MaintenanceOrderPriorityVo.create(entity.priority),
      entity.receivedAt ? MaintenanceOrderReceivedAtVo.create(entity.receivedAt) : undefined,
      entity.assignedAt ? MaintenanceOrderAssignedAtVo.create(entity.assignedAt) : undefined,
      entity.estimatedDeliveryAt ? MaintenanceOrderEstimatedDeliveryAtVo.create(entity.estimatedDeliveryAt) : undefined,
      entity.deliveredAt ? MaintenanceOrderDeliveredAtVo.create(entity.deliveredAt) : undefined,
      entity.observations ? MaintenanceOrderObservationsVo.create(entity.observations) : undefined,
      entity.client?.id ? MaintenanceOrderClientIdVo.create(entity.client.id) : undefined,
      entity.technician?.id ? MaintenanceOrderTechnicianIdVo.create(entity.technician.id) : undefined,
      entity.createdAt ? MaintenanceOrderCreatedVo.create(entity.createdAt) : undefined,
      entity.updatedAt ? MaintenanceOrderUpdatedVo.create(entity.updatedAt) : undefined,
    );
  }

  static toTypeorm(domain: MaintenanceOrder): MaintenanceOrderTypeormEntity {
    if (!domain) {
      throw new Error('Cannot map null domain to TypeORM entity');
    }

    const entity = new MaintenanceOrderTypeormEntity();

    entity.id = domain.getId();
    entity.equipmentType = domain.getEquipmentType();
    entity.brand = domain.getBrand();
    entity.model = domain.getModel();
    entity.serialNumber = domain.getSerialNumber();
    entity.failureDescription = domain.getFailureDescription();
    entity.state = domain.getState();
    entity.priority = domain.getPriority();
    entity.receivedAt = domain.getReceivedAt();
    entity.assignedAt = domain.getAssignedAt();
    entity.estimatedDeliveryAt = domain.getEstimatedDeliveryAt();
    entity.deliveredAt = domain.getDeliveredAt();
    entity.observations = domain.getObservations();
    entity.createdAt = domain.getCreated();
    entity.updatedAt = domain.getUpdated();

    // Map relationships
    const clientId = domain.getClientId();
    if (clientId) {
      entity.client = { id: clientId } as any;
    }

    const technicianId = domain.getTechnicianId();
    if (technicianId) {
      entity.technician = { id: technicianId } as any;
    }

    return entity;
  }
}
