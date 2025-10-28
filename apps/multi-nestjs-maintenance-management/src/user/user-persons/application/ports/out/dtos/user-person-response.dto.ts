import { ApiProperty } from '@nestjs/swagger';

export class UserPersonResponseDto {
	@ApiProperty({ description: 'ID de la persona' })
	id: string;

	@ApiProperty({ description: 'Nombre de la persona' })
	name: string;

	@ApiProperty({ description: 'Número de documento' })
	documentNumber: string;

	@ApiProperty({ description: 'Tipo de documento', required: false })
	documentType?: string;

	@ApiProperty({ description: 'Teléfono', required: false })
	phone?: string;

	@ApiProperty({ description: 'Dirección', required: false })
	address?: string;

	@ApiProperty({ description: 'Correo electrónico' })
	email: string;

	@ApiProperty({ description: 'Tipo de persona', required: false })
	personType?: string;

	@ApiProperty({ description: 'Fecha de creación', required: false })
	created?: Date;

	@ApiProperty({ description: 'Fecha de actualización', required: false })
	updated?: Date;
}
