import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsOptional, IsString } from "class-validator";

export class UserClientUpdateRequestDto {
	@ApiProperty({ type: String, required: false, description: 'Código único del cliente' })
	@IsOptional()
	@IsString()
	clientCode?: string;

	@ApiProperty({ type: String, required: false, description: 'Estado del cliente' })
	@IsOptional()
	@IsString()
	state?: string;

	@ApiProperty({ type: String, required: false, description: 'Observaciones' })
	@IsOptional()
	@IsString()
	observations?: string;

	@ApiProperty({ type: String, required: false, description: 'UUID de la persona asociada' })
	@IsOptional()
	@IsString()
	personId?: string;

	@ApiProperty({ type: String, required: false, description: 'Fecha de actualización' })
	@IsOptional()
	@IsDateString()
	updatedAt?: string;
}