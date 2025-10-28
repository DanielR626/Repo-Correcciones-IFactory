import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsEmail, IsDateString } from 'class-validator';

export class UpdateUserPersonRequestDto {
	@ApiProperty({ type: String, required: false })
	@IsString()
	name: string;

	@ApiProperty({ type: String, required: false })
	@IsString()
	documentNumber: string;

	@ApiProperty({ type: String, required: false })
	@IsString()
	documentType: string;

	@ApiProperty({ type: String, required: false })
	@IsString()
	phone: string;

	@ApiProperty({ type: String, required: false })
	@IsString()
	address: string;

	@ApiProperty({ type: String, required: false })
	@IsEmail()
	email: string;

	@ApiProperty({ type: String, required: false })
	@IsString()
	personType: string;

}