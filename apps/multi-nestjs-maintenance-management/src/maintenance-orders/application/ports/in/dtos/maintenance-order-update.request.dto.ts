import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';
import { MaintenanceOrderState, MaintenanceOrderPriority } from './maintenance-order-create.request.dto';

export class MaintenanceOrdersUpdateRequestDto {
  @ApiProperty({ description: 'ID de la orden de mantenimiento', example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  id: string;

  @ApiProperty({ description: 'Tipo de equipo', example: 'Laptop', maxLength: 50 })
  @IsString()
  @MaxLength(50)
  equipmentType: string;

  @ApiProperty({ description: 'Marca del equipo', example: 'Dell', maxLength: 50 })
  @IsString()
  @MaxLength(50)
  brand: string;

  @ApiProperty({ description: 'Modelo del equipo', example: 'Inspiron 15', maxLength: 50 })
  @IsString()
  @MaxLength(50)
  model: string;

  @ApiProperty({ description: 'Número de serie', example: 'SN123456789', maxLength: 100 })
  @IsString()
  @MaxLength(100)
  serialNumber: string;

  @ApiProperty({ description: 'Descripción de la falla' })
  @IsString()
  @MinLength(10)
  failureDescription: string;

  @ApiProperty({ description: 'Estado de la orden', example: MaintenanceOrderState.PENDING })
  @IsEnum(MaintenanceOrderState)
  @IsOptional()
  state?: MaintenanceOrderState;

  @ApiProperty({ description: 'Prioridad de la orden', example: MaintenanceOrderPriority.MEDIUM })
  @IsEnum(MaintenanceOrderPriority)
  @IsOptional()
  priority?: MaintenanceOrderPriority;

  @ApiProperty({ description: 'Fecha de recepción', required: false })
  @IsOptional()
  @IsDateString()
  receivedAt?: string;

  @ApiProperty({ description: 'Fecha de asignación', required: false })
  @IsOptional()
  @IsDateString()
  assignedAt?: string;

  @ApiProperty({ description: 'Fecha estimada de entrega', required: false })
  @IsOptional()
  @IsDateString()
  estimatedDeliveryAt?: string;

  @ApiProperty({ description: 'Fecha de entrega real', required: false })
  @IsOptional()
  @IsDateString()
  deliveredAt?: string;

  @ApiProperty({ description: 'Observaciones', required: false })
  @IsOptional()
  @IsString()
  observations?: string;

  @ApiProperty({ description: 'UUID del cliente' })
  @IsUUID()
  clientId: string;

  @ApiProperty({ description: 'UUID del técnico', required: false })
  @IsOptional()
  @IsUUID()
  technicianId?: string;

  @ApiProperty({ description: 'Fecha de creación' })
  @IsDateString()
  createdAt: string;

  @ApiProperty({ description: 'Fecha de actualización' })
  @IsDateString()
  updatedAt: string;
}