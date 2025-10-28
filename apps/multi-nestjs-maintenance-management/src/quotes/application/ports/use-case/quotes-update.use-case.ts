import { Inject } from '@nestjs/common';
import { QuoteUpdateRequestDto } from '../in/dtos/quote-update.request.dto';
import { QUOTES_UPDATE_USE_CASE_PORT, QuotesUpdateUseCasePort } from '../in/use-cases/quote-update.use-case';
import { QuoteResponseDto } from '../out/dtos/quote.response.dto';
import type { QuotesServicePort } from '../out/services/quotes.services.port';

export class QuotesUpdateUseCase implements QuotesUpdateUseCasePort {
    constructor(
        @Inject(QUOTES_UPDATE_USE_CASE_PORT)
        private readonly quotesServicePort: QuotesServicePort,
    ) {}

            execute(id: string, payload: QuoteUpdateRequestDto): Promise<QuoteResponseDto> {
                return this.quotesServicePort.update(id, payload);
            }
}