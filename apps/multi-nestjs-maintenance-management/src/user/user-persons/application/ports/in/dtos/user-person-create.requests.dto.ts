import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsEmail } from 'class-validator';

export class CreateUserPersonRequestDto {
	@ApiProperty({ description: 'Nombre de la persona' })
	@IsString()
	name: string;

	@ApiProperty({ description: 'Número de documento', uniqueItems: true })
	@IsString()
	documentNumber: string;

	@ApiProperty({ description: 'Tipo de documento', required: true })
	@IsString()
	documentType: string;

	@ApiProperty({ description: 'Teléfono' })
	@IsString()
	phone: string;

	@ApiProperty({ description: 'Dirección', required: true})
	@IsString()
	address: string;

	@ApiProperty({ description: 'Correo electrónico', uniqueItems: true })
	@IsEmail()
	email: string;

	@ApiProperty({ description: 'Tipo de persona', required: true })
	@IsString()
	personType: string;
}