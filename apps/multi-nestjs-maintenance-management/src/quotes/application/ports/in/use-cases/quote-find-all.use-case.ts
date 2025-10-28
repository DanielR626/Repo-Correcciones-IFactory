import { QuoteResponseDto } from '../../out/dtos/quote.response.dto';

export interface QuoteFindAllUseCasePort {
  execute(): Promise<QuoteResponseDto[]>;
}

export const QUOTES_FIND_ALL_USE_CASE_PORT = Symbol('QuotesFindAllUseCasePort');
