import { QuoteCreateRequestDto } from '../in/dtos/quote-create.request.dto';
import { QuotesCreateUseCasePort } from '../in/use-cases/quote-create.use-case';
import { QuoteResponseDto } from '../out/dtos/quote.response.dto';
// import { QuotesServicePort } from '../out/services/quotes.service.port'; // Si tienes el servicio, descomenta y ajusta la ruta

export class QuotesCreateUseCaseAdapter implements QuotesCreateUseCasePort {
    constructor(
        private readonly quotesService: any, // Cambia 'any' por QuotesServicePort si tienes el port definido
    ) {}

    async execute(payload: QuoteCreateRequestDto): Promise<QuoteResponseDto> {
        return this.quotesService.create(payload);
    }
}