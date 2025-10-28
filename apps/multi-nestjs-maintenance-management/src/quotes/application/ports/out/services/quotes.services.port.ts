import { QuoteCreateRequestDto } from '../../in/dtos/quote-create.request.dto';
import { QuoteUpdateRequestDto } from '../../in/dtos/quote-update.request.dto';
import { QuoteResponseDto } from '../dtos/quote.response.dto';

export interface QuotesServicePort {
	create(payload: QuoteCreateRequestDto): Promise<QuoteResponseDto>;
	find(id: string): Promise<QuoteResponseDto>;
	delete(id: string): Promise<QuoteResponseDto>;
	update(id: string, payload: QuoteUpdateRequestDto): Promise<QuoteResponseDto>;
}
