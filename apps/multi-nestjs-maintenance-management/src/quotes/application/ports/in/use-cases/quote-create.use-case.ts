import { QuoteCreateRequestDto } from '../dtos/quote-create.request.dto';
import { QuoteResponseDto } from '../../out/dtos/quote.response.dto';

export interface QuotesCreateUseCasePort {
  execute(payload: QuoteCreateRequestDto): Promise<QuoteResponseDto>;
}

export const QUOTES_CREATE_USE_CASE_PORT = Symbol('QuotesCreateUseCasePort');
