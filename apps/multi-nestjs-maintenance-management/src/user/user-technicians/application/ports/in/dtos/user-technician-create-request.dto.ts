import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsDateString } from 'class-validator';

export class UserTechnicianCreateRequestDto {
  @ApiProperty({ description: 'Especialidad del técnico' })
  @IsString()
  specialty: string;

  @ApiProperty({ description: 'Estado del técnico' })
  @IsString()
  status: string;

  @ApiProperty({ description: 'ID de la persona asociada', type: String })
  @IsString()
  personId: string;

  @ApiProperty({ description: 'Fecha de creación', required: false })
  @IsOptional()
  @IsDateString()
  createdAt?: Date;

  @ApiProperty({ description: 'Fecha de actualización', required: false })
  @IsOptional()
  @IsDateString()
  updatedAt?: Date;
}
