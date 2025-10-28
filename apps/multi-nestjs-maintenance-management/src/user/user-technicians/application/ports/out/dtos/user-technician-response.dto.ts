import { ApiProperty } from '@nestjs/swagger';

export class UserTechnicianResponseDto {
  @ApiProperty({ description: 'ID del técnico', type: String })
  id: string;

  @ApiProperty({ description: 'Especialidad del técnico' })
  specialty: string;

  @ApiProperty({ description: 'Estado del técnico' })
  status: string;

  @ApiProperty({ description: 'ID de la persona asociada' })
  personId: number;

  @ApiProperty({ description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  updatedAt: Date;
}
