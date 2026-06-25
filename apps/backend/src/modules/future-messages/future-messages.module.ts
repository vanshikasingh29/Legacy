import { Module } from '@nestjs/common';
import { FutureMessagesController } from './future-messages.controller';
import { FutureMessagesService } from './future-messages.service';

@Module({
  controllers: [FutureMessagesController],
  providers: [FutureMessagesService],
  exports: [FutureMessagesService],
})
export class FutureMessagesModule {}
