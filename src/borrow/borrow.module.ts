import { Module } from '@nestjs/common';
import { BorrowController } from './borrow.controller';
import { BorrowService } from './borrow.service';
import { Logger } from './borrow.logger';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[PrismaModule],
  controllers: [BorrowController],
  providers: [BorrowService, Logger]
})
export class BorrowModule {}
