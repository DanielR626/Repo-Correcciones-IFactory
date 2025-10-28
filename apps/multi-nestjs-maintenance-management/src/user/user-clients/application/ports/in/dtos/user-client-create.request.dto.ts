import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsDateString, IsUUID } from 'class-validator';

export class UserClientCreateRequestDto {
  @ApiProperty({ description: 'Nombre del cliente' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Email del cliente', required: false })
  @IsString()
  email?: string;

  @ApiProperty({ description: 'Teléfono del cliente', required: false })
  @IsString()
  phone?: string;

  @ApiProperty({ description: 'Dirección del cliente', required: false })
  @IsString()
  address?: string;

  @ApiProperty({ description: 'Código único del cliente' })
  @IsString()
  clientCode: string;

  @ApiProperty({ description: 'Estado del cliente' })
  @IsString()
  state: string;

  @ApiProperty({ description: 'Observaciones', required: false })
  @IsString()
  observations?: string;

  @ApiProperty({ description: 'UUID válido de la persona asociada' })
  @IsUUID()
  @IsString()
  personId: string;

  // @ApiProperty({ description: 'Fecha de creación', required: false })
  // @IsOptional()
  // @IsDateString()
  // createdAt?: Date;

  // @ApiProperty({ description: 'Fecha de actualización', required: false })
  // @IsOptional()
  // @IsDateString()
  // updatedAt?: Date;
}