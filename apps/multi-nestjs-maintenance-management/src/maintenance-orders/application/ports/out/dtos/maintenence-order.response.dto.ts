import { ApiProperty } from '@nestjs/swagger';

export class MaintenanceOrderResponseDto {
  @ApiProperty({ description: 'ID de la orden' })
  id: string;

  @ApiProperty({ description: 'Tipo de equipo' })
  equipmentType: string;

  @ApiProperty({ description: 'Marca' })
  brand: string;

  @ApiProperty({ description: 'Modelo' })
  model: string;

  @ApiProperty({ description: 'Número de serie' })
  serialNumber: string;

  @ApiProperty({ description: 'Descripción de la falla' })
  failureDescription: string;

  @ApiProperty({ description: 'Estado de la orden' })
  state: string;

  @ApiProperty({ description: 'Prioridad' })
  priority: string;

  @ApiProperty({ description: 'Fecha de recepción', required: false })
  receivedAt?: Date;

  @ApiProperty({ description: 'Fecha de asignación', required: false })
  assignedAt?: Date;

  @ApiProperty({ description: 'Fecha estimada de entrega', required: false })
  estimatedDeliveryAt?: Date;

  @ApiProperty({ description: 'Fecha de entrega real', required: false })
  deliveredAt?: Date;

  @ApiProperty({ description: 'Observaciones', required: false })
  observations?: string;

  @ApiProperty({ description: 'UUID del cliente' })
  clientId: string;

  @ApiProperty({ description: 'UUID del técnico asignado', required: false })
  technicianId?: string;

  @ApiProperty({ description: 'Fecha de creación', required: false })
  created?: Date;

  @ApiProperty({ description: 'Fecha de actualización', required: false })
  updated?: Date;
}