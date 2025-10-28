import { Injectable } from '@nestjs/common';
import { QuoteCreateRequestDto } from './application/ports/in/dtos/quote-create.request.dto';


@Injectable()
export class QuotesService {
  create(createQuoteDto: QuoteCreateRequestDto) {
    return 'This action adds a new quote';
  }

  findAll() {
    return `This action returns all quotes`;
  }

  findOne(id: string) {
    return `This action returns a #${id} quote`;
  }



  remove(id: string) {
    return `This action removes a #${id} quote`;
  }
}
