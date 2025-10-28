import { QuoteUpdateRequestDto } from '../dtos/quote-update.request.dto';
import { QuoteResponseDto } from '../../out/dtos/quote.response.dto';

export interface QuotesUpdateUseCasePort {
  execute(id: string, payload: QuoteUpdateRequestDto): Promise<QuoteResponseDto>;
}

export const QUOTES_UPDATE_USE_CASE_PORT = Symbol('QuotesUpdateUseCasePort');
