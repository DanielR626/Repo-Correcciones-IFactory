import { QuoteResponseDto } from '../../out/dtos/quote.response.dto';

export interface QuoteFindOneUseCasePort {
  execute(id: string): Promise<QuoteResponseDto>;
}

export const QUOTES_FIND_ONE_USE_CASE_PORT = Symbol('QuotesFindOneUseCasePort');
