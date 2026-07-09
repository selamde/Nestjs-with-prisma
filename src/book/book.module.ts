import { Module } from '@nestjs/common';
import { BookController } from './book.controller';
import { BookService } from './book.service';
import { Logger } from './book.logger';

@Module({
  controllers: [BookController],
  providers: [BookService, Logger]
})
export class BookModule {}
