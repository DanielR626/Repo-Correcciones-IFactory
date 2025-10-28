import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsNumber, IsOptional, IsString, IsArray } from "class-validator";

export class QuoteDetailUpdateDto {
	@ApiProperty({ type: String, required: false })
	@IsOptional()
	@IsString()
	item?: string;

	@ApiProperty({ type: Number, required: false })
	@IsOptional()
	@IsNumber()
	quantity?: number;

	@ApiProperty({ type: Number, required: false })
	@IsOptional()
	@IsNumber()
	price?: number;
}

export class QuoteUpdateRequestDto {
	@ApiProperty({ type: String, required: false })
	@IsOptional()
	@IsString()
	quoteNumber?: string;

	@ApiProperty({ type: [QuoteDetailUpdateDto], required: false })
	@IsOptional()
	@IsArray()
	details?: QuoteDetailUpdateDto[];

	@ApiProperty({ type: Number, required: false })
	@IsOptional()
	@IsNumber()
	subtotal?: number;

	@ApiProperty({ type: Number, required: false })
	@IsOptional()
	@IsNumber()
	vat?: number;

	@ApiProperty({ type: Number, required: false })
	@IsOptional()
	@IsNumber()
	total?: number;

	@ApiProperty({ type: String, required: false })
	@IsOptional()
	@IsString()
	status?: string;

	@ApiProperty({ type: String, required: false })
	@IsOptional()
	@IsDateString()
	generatedAt?: string;

	@ApiProperty({ type: String, required: false })
	@IsOptional()
	@IsDateString()
	respondedAt?: string;

	@ApiProperty({ type: String, required: false })
	@IsOptional()
	@IsString()
	orderId?: string;

	@ApiProperty({ type: String, required: false })
	@IsOptional()
	@IsDateString()
	updatedAt?: string;
}