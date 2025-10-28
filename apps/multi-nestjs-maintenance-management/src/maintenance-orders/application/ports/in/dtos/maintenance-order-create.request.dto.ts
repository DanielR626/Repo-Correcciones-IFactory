import { ApiProperty } from '@nestjs/swagger';
import { 
  IsString, 
  IsOptional, 
  IsDateString, 
  IsUUID, 
  IsEnum,
  MaxLength,
  MinLength 
} from 'class-validator';

export enum MaintenanceOrderState {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum MaintenanceOrderPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export class MaintenanceOrderCreateRequestDto {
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

  @ApiProperty({ description: 'Número de serie del equipo', example: 'SN123456789', maxLength: 100 })
  @IsString()
  @MaxLength(100)
  serialNumber: string;

  @ApiProperty({ description: 'Descripción de la falla', example: 'El equipo no enciende y hace un sonido extraño' })
  @IsString()
  @MinLength(10)
  failureDescription: string;

  @ApiProperty({ description: 'Estado de la orden', enum: MaintenanceOrderState, example: MaintenanceOrderState.PENDING, default: MaintenanceOrderState.PENDING })
  @IsEnum(MaintenanceOrderState)
  @IsOptional()
  state?: MaintenanceOrderState;

  @ApiProperty({ description: 'Prioridad de la orden', enum: MaintenanceOrderPriority, example: MaintenanceOrderPriority.MEDIUM, default: MaintenanceOrderPriority.MEDIUM })
  @IsEnum(MaintenanceOrderPriority)
  @IsOptional()
  priority?: MaintenanceOrderPriority;

  @ApiProperty({ description: 'Fecha de recepción del equipo', example: '2025-10-09T15:30:00Z', required: false })
  @IsOptional()
  @IsDateString()
  receivedAt?: string;

  @ApiProperty({ description: 'Fecha de asignación a técnico', example: '2025-10-09T16:00:00Z', required: false })
  @IsOptional()
  @IsDateString()
  assignedAt?: string;

  @ApiProperty({ description: 'Fecha estimada de entrega', example: '2025-10-15T10:00:00Z', required: false })
  @IsOptional()
  @IsDateString()
  estimatedDeliveryAt?: string;

  @ApiProperty({ description: 'Fecha de entrega real', example: '2025-10-14T14:30:00Z', required: false })
  @IsOptional()
  @IsDateString()
  deliveredAt?: string;

  @ApiProperty({ description: 'Observaciones adicionales', example: 'Cliente solicita revisión completa', required: false })
  @IsOptional()
  @IsString()
  observations?: string;

  @ApiProperty({ description: 'UUID del cliente', example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  clientId: string;

  @ApiProperty({ description: 'UUID del técnico asignado', example: '660e8400-e29b-41d4-a716-446655440001', required: false })
  @IsOptional()
  @IsUUID()
  technicianId?: string;
}