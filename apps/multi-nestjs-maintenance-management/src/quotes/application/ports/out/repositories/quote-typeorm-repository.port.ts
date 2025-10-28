import { Quote as QuoteTypeormEntity } from '../../../../infrastructure/adapters/out/database/typeorm/entities/quotes.typeorm.entity';
import { QuoteFilterRequestDto } from '../../in';


export interface QuoteTypeOrmRepositoryPort {
  save(quote: QuoteTypeormEntity): Promise<QuoteTypeormEntity>;
  findById(id: string): Promise<QuoteTypeormEntity | null>;
  find(filters?: QuoteFilterRequestDto): Promise<{ items: QuoteTypeormEntity[]; total: number }>;
}

export const QUOTE_TYPEORM_REPOSITORY_PORT = Symbol('QuoteTypeOrmRepositoryPort');
