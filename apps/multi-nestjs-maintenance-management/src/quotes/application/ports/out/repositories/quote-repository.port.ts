import { Quote } from '../../../../domain/entities';
import { QuoteFilterRequestDto } from '../../in';


export interface QuoteRepositoryPort {
  create(quote: Quote): Promise<Quote>;
  findById(id: string): Promise<Quote | null>;
  findAll(filters?: QuoteFilterRequestDto): Promise<{ items: Quote[]; total: number }>;
  delete(id: string): Promise<void>;
}

export const QUOTE_REPOSITORY_PORT = Symbol('QuoteRepositoryPort');
