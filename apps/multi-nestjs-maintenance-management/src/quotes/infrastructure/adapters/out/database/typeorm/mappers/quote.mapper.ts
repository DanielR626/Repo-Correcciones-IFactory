import { Quote } from 'apps/multi-nestjs-maintenance-management/src/quotes/domain/entities/quote.entity';
import { QuoteTypeormEntity } from '../entities/quotes.typeorm.entity';
import {
  QuoteIdVo,
  QuoteNumberVo,
  QuoteDetailsVo,
  QuoteSubtotalVo,
  QuoteVatVo,
  QuoteTotalVo,
  QuoteStatusVo,
  QuoteGeneratedAtVo,
  QuoteRespondedAtVo,
  QuoteCreatedVo,
  QuoteUpdatedVo,
} from 'apps/multi-nestjs-maintenance-management/src/quotes/domain/value-objects';

export class QuoteMapper {
  static toDomain(entity: QuoteTypeormEntity): Quote {
    if (!entity) {
      throw new Error('Cannot map null entity to domain');
    }

    return new Quote(
      new QuoteIdVo(entity.id),
      QuoteNumberVo.create(entity.quoteNumber),
      QuoteDetailsVo.create(entity.details),
      QuoteSubtotalVo.create(entity.subtotal),
      QuoteVatVo.create(entity.vat),
      QuoteTotalVo.create(entity.total),
      QuoteStatusVo.create(entity.status),
      entity.generatedAt ? QuoteGeneratedAtVo.create(entity.generatedAt) : undefined,
      entity.respondedAt ? QuoteRespondedAtVo.create(entity.respondedAt) : undefined,
      QuoteCreatedVo.create(entity.createdAt),
      QuoteUpdatedVo.create(entity.updatedAt),
      entity.order?.id,
    );
  }

  static toTypeorm(domain: Quote): QuoteTypeormEntity {
    if (!domain) {
      throw new Error('Cannot map null domain to TypeORM entity');
    }

    const entity = new QuoteTypeormEntity();

    const id = domain.getId();
    entity.id = typeof id === 'number' ? id : parseInt(id as string, 10);
    entity.quoteNumber = domain.getQuoteNumber();
    entity.details = domain.getDetails();
    entity.subtotal = domain.getSubtotal();
    entity.vat = domain.getVat();
    entity.total = domain.getTotal();
    entity.status = domain.getStatus();
    entity.generatedAt = domain.getGeneratedAt() || null;
    entity.respondedAt = domain.getRespondedAt() || null;
    entity.createdAt = domain.getCreatedAt();
    entity.updatedAt = domain.getUpdatedAt();

    // Map order relationship
    const orderId = domain.getOrderId();
    if (orderId) {
      entity.order = { id: orderId } as any;
    }

    return entity;
  }
}
