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
} from '../value-objects/index';

export class MaintenanceOrder {
  constructor(
    private readonly id: MaintenanceOrderIdVo,
    private readonly equipmentType: MaintenanceOrderEquipmentTypeVo,
    private readonly brand: MaintenanceOrderBrandVo,
    private readonly model: MaintenanceOrderModelVo,
    private readonly serialNumber: MaintenanceOrderSerialNumberVo,
    private readonly failureDescription: MaintenanceOrderFailureDescriptionVo,
    private readonly state: MaintenanceOrderStateVo,
    private readonly priority: MaintenanceOrderPriorityVo,
    private readonly receivedAt?: MaintenanceOrderReceivedAtVo,
    private readonly assignedAt?: MaintenanceOrderAssignedAtVo,
    private readonly estimatedDeliveryAt?: MaintenanceOrderEstimatedDeliveryAtVo,
    private readonly deliveredAt?: MaintenanceOrderDeliveredAtVo,
    private readonly observations?: MaintenanceOrderObservationsVo,
    private readonly clientId?: MaintenanceOrderClientIdVo,
    private readonly technicianId?: MaintenanceOrderTechnicianIdVo,
    private readonly created?: MaintenanceOrderCreatedVo,
    private readonly updated?: MaintenanceOrderUpdatedVo,
  ) {}

  getId() {
    return this.id.getValue();
  }
  getEquipmentType() {
    return this.equipmentType.getValue();
  }
  getBrand() {
    return this.brand.getValue();
  }
  getModel() {
    return this.model.getValue();
  }
  getSerialNumber() {
    return this.serialNumber.getValue();
  }
  getFailureDescription() {
    return this.failureDescription.getValue();
  }
  getState() {
    return this.state.getValue();
  }
  getPriority() {
    return this.priority.getValue();
  }
  getReceivedAt() {
    return this.receivedAt ? this.receivedAt.getValue() : undefined;
  }
  getAssignedAt() {
    return this.assignedAt ? this.assignedAt.getValue() : undefined;
  }
  getEstimatedDeliveryAt() {
    return this.estimatedDeliveryAt ? this.estimatedDeliveryAt.getValue() : undefined;
  }
  getDeliveredAt() {
    return this.deliveredAt ? this.deliveredAt.getValue() : undefined;
  }
  getObservations() {
    return this.observations ? this.observations.getValue() : undefined;
  }
  getClientId() {
    return this.clientId ? this.clientId.getValue() : undefined;
  }
  getTechnicianId() {
    return this.technicianId ? this.technicianId.getValue() : undefined;
  }
  getCreated() {
    return this.created ? this.created.getValue() : undefined;
  }
  getUpdated() {
    return this.updated ? this.updated.getValue() : undefined;
  }

  toPrimitives() {
    return {
      id: this.getId(),
      equipmentType: this.getEquipmentType(),
      brand: this.getBrand(),
      model: this.getModel(),
      serialNumber: this.getSerialNumber(),
      failureDescription: this.getFailureDescription(),
      state: this.getState(),
      priority: this.getPriority(),
      receivedAt: this.getReceivedAt(),
      assignedAt: this.getAssignedAt(),
      estimatedDeliveryAt: this.getEstimatedDeliveryAt(),
      deliveredAt: this.getDeliveredAt(),
      observations: this.getObservations(),
      clientId: this.getClientId(),
      technicianId: this.getTechnicianId(),
      created: this.getCreated(),
      updated: this.getUpdated(),
    };
  }
}
