import { ApiProperty } from '@nestjs/swagger';

export class QuoteResponseDto {
	@ApiProperty({ description: 'ID de la cotización' })
	id: string;

	@ApiProperty({ description: 'Número de cotización' })
	quoteNumber: string;

	@ApiProperty({ description: 'Detalles de la cotización', type: Array })
	details: Array<{ item: string; quantity: number; price: number }>;

	@ApiProperty({ description: 'Subtotal' })
	subtotal: number;

	@ApiProperty({ description: 'IVA (VAT)' })
	vat: number;

	@ApiProperty({ description: 'Total' })
	total: number;

	@ApiProperty({ description: 'Estado de la cotización' })
	status: string;

	@ApiProperty({ description: 'Fecha de generación', required: false })
	generatedAt?: Date;

	@ApiProperty({ description: 'Fecha de respuesta', required: false })
	respondedAt?: Date;

	@ApiProperty({ description: 'UUID de la orden de mantenimiento' })
	orderId: string;

	@ApiProperty({ description: 'Fecha de creación', required: false })
	createdAt?: Date;

	@ApiProperty({ description: 'Fecha de actualización', required: false })
	updatedAt?: Date;
}