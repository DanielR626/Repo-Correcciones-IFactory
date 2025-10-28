import { ApiProperty } from '@nestjs/swagger';

export class UserClientResponseDto {
    @ApiProperty({ description: 'ID del cliente' })
    id: string;

    @ApiProperty({ description: 'Cédula o documento de identidad de la persona asociada' })
    documentId: string;

    @ApiProperty({ description: 'Nombre completo del cliente' })
    name: string;

    @ApiProperty({ description: 'Correo electrónico del cliente', required: false })
    email?: string;

    @ApiProperty({ description: 'Teléfono del cliente', required: false })
    phone?: string;

    @ApiProperty({ description: 'Dirección del cliente', required: false })
    address?: string;

    @ApiProperty({ description: 'Código único del cliente' })
    clientCode: string;

    @ApiProperty({ description: 'Estado del cliente' })
    state: string;

    @ApiProperty({ description: 'Observaciones', required: false })
    observations?: string;

    @ApiProperty({ description: 'UUID de la persona asociada' })
    personId: string;

    @ApiProperty({ description: 'Fecha de creación', required: false })
    createdAt?: Date;

    @ApiProperty({ description: 'Fecha de actualización', required: false })
    updatedAt?: Date;
}