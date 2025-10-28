import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class UserTechnicianFilterDto {
  @ApiPropertyOptional({ description: 'Página (paginación)', example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ description: 'Tamaño de página (paginación)', example: 20 })
  @IsOptional()
  @IsInt()
  @Min(1)
  limit?: number;

  @ApiPropertyOptional({ description: 'Búsqueda libre (nombre, especialidad)', example: 'Juan' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Especialidad', example: 'Reparación de laptops' })
  @IsOptional()
  @IsString()
  specialty?: string;

  @ApiPropertyOptional({ description: 'Estado del técnico', example: 'ACTIVE' })
  @IsOptional()
  @IsString()
  state?: string;
}
