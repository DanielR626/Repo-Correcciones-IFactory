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
} from '../value-objects';

export interface QuoteDetail {
  item: string;
  quantity: number;
  price: number;
}

/**
 * Quote domain entity
 * Pure domain model without ORM decorators
 */
export class Quote {
  constructor(
    private readonly id: QuoteIdVo,
    private readonly quoteNumber: QuoteNumberVo,
    private readonly details: QuoteDetailsVo,
    private readonly subtotal: QuoteSubtotalVo,
    private readonly vat: QuoteVatVo,
    private readonly total: QuoteTotalVo,
    private readonly status: QuoteStatusVo,
    private readonly generatedAt: QuoteGeneratedAtVo | undefined,
    private readonly respondedAt: QuoteRespondedAtVo | undefined,
    private readonly createdAt: QuoteCreatedVo,
    private readonly updatedAt: QuoteUpdatedVo,
    private readonly orderId?: number,
  ) {}

  getId(): number | string {
    return this.id.getValue();
  }

  getQuoteNumber(): string {
    return this.quoteNumber.getValue();
  }

  getDetails(): QuoteDetail[] {
    return this.details.getValue();
  }

  getSubtotal(): number {
    return this.subtotal.getValue();
  }

  getVat(): number {
    return this.vat.getValue();
  }

  getTotal(): number {
    return this.total.getValue();
  }

  getStatus(): string {
    return this.status.getValue();
  }

  getGeneratedAt(): Date | undefined | null {
    return this.generatedAt?.getValue();
  }

  getRespondedAt(): Date | undefined | null {
    return this.respondedAt?.getValue();
  }

  getCreatedAt(): Date {
    return this.createdAt.getValue();
  }

  getUpdatedAt(): Date {
    return this.updatedAt.getValue();
  }

  getOrderId(): number | undefined {
    return this.orderId;
  }

  toPrimitives() {
    return {
      id: this.getId(),
      quoteNumber: this.getQuoteNumber(),
      details: this.getDetails(),
      subtotal: this.getSubtotal(),
      vat: this.getVat(),
      total: this.getTotal(),
      status: this.getStatus(),
      generatedAt: this.getGeneratedAt(),
      respondedAt: this.getRespondedAt(),
      createdAt: this.getCreatedAt(),
      updatedAt: this.getUpdatedAt(),
      orderId: this.getOrderId(),
    };
  }
}
