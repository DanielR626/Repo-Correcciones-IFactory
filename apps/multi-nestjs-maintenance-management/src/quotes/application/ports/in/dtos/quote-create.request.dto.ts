import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsArray, IsOptional, IsDateString } from 'class-validator';

export class QuoteDetailDto {
	@ApiProperty({ description: 'Nombre del ítem' })
	@IsString()
	item: string;

	@ApiProperty({ description: 'Cantidad' })
	@IsNumber()
	quantity: number;

	@ApiProperty({ description: 'Precio unitario' })
	@IsNumber()
	price: number;
}

export class QuoteCreateRequestDto {
	@ApiProperty({ description: 'Número de cotización' })
	@IsString()
	quoteNumber: string;

	@ApiProperty({ description: 'Detalles de la cotización', type: [QuoteDetailDto] })
	@IsArray()
	details: QuoteDetailDto[];

	@ApiProperty({ description: 'Subtotal' })
	@IsNumber()
	subtotal: number;

	@ApiProperty({ description: 'IVA (VAT)' })
	@IsNumber()
	vat: number;

	@ApiProperty({ description: 'Total' })
	@IsNumber()
	total: number;

	@ApiProperty({ description: 'Estado de la cotización' })
	@IsString()
	status: string;

	@ApiProperty({ description: 'Fecha de generación', required: false })
	@IsOptional()
	@IsDateString()
	generatedAt?: Date;

	@ApiProperty({ description: 'Fecha de respuesta', required: false })
	@IsOptional()
	@IsDateString()
	respondedAt?: Date;

	@ApiProperty({ description: 'UUID de la orden de mantenimiento' })
	@IsString()
	orderId: string;

	@ApiProperty({ description: 'Fecha de creación', required: false })
	@IsOptional()
	@IsDateString()
	createdAt?: Date;

	@ApiProperty({ description: 'Fecha de actualización', required: false })
	@IsOptional()
	@IsDateString()
	updatedAt?: Date;
}