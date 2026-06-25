import { Module } from '@nestjs/common';
import { WisdomController } from './wisdom.controller';
import { WisdomService } from './wisdom.service';

@Module({
  controllers: [WisdomController],
  providers: [WisdomService],
  exports: [WisdomService],
})
export class WisdomModule {}
