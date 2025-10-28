import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsNumber, IsOptional, IsString } from "class-validator";

export class UserTechnicianUpdateRequestDto {
	@ApiProperty({ type: String, required: false, description: 'Especialidad del técnico' })
	@IsOptional()
	@IsString()
	specialty?: string;

	@ApiProperty({ type: String, required: false, description: 'Estado del técnico' })
	@IsOptional()
	@IsString()
	status?: string;

		@ApiProperty({ type: String, required: false, description: 'ID de la persona asociada' })
		@IsOptional()
		@IsString()
		personId?: string;

	@ApiProperty({ type: String, required: false, description: 'Fecha de actualización' })
	@IsOptional()
	@IsDateString()
	updatedAt?: string;
}
