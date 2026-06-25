import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { VectorService } from './vector.service';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CurrentUser, CurrentUserData } from '../../common/decorators/current-user.decorator';

@ApiTags('Vector Search')
@ApiBearerAuth()
@Controller('vector')
@UseGuards(AuthGuard)
export class VectorController {
  constructor(private vectorService: VectorService) {}

  @Post('search')
  @ApiOperation({ summary: 'Semantic search across memories' })
  async search(
    @CurrentUser() user: CurrentUserData,
    @Body() body: { query: string; embedding: number[] },
  ) {
    const results = await this.vectorService.searchSimilar(
      body.embedding,
      10,
      user.id,
    );
    return { results };
  }

  @Post('upsert')
  @ApiOperation({ summary: 'Store embedding for a memory' })
  async upsert(
    @Body() body: { memoryId: string; embedding: number[] },
  ) {
    await this.vectorService.upsertEmbedding(body.memoryId, body.embedding);
    return { success: true };
  }

  @Post('initialize')
  @ApiOperation({ summary: 'Initialize vector index for user' })
  async initialize(@CurrentUser() user: CurrentUserData) {
    await this.vectorService.initializeLocalIndex(user.id);
    return { success: true };
  }
}
