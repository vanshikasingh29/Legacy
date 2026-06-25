import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './common/prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { MemoriesModule } from './modules/memories/memories.module';
import { TimelineModule } from './modules/timeline/timeline.module';
import { RelationshipsModule } from './modules/relationships/relationships.module';
import { WisdomModule } from './modules/wisdom/wisdom.module';
import { FutureMessagesModule } from './modules/future-messages/future-messages.module';
import { AIModule } from './modules/ai/ai.module';
import { StorageModule } from './modules/storage/storage.module';
import { VectorModule } from './modules/vector/vector.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    PrismaModule,
    UsersModule,
    MemoriesModule,
    TimelineModule,
    RelationshipsModule,
    WisdomModule,
    FutureMessagesModule,
    AIModule,
    StorageModule,
    VectorModule,
  ],
})
export class AppModule {}
