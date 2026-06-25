import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AIService } from './ai.service';
import { AuthGuard } from '../../common/guards/auth.guard';

@ApiTags('AI')
@ApiBearerAuth()
@Controller('ai')
@UseGuards(AuthGuard)
export class AIController {
  constructor(private aiService: AIService) {}

  @Post('chat')
  @ApiOperation({ summary: 'Chat with AI assistant' })
  async chat(@Body() body: { message: string; context?: string }) {
    const messages = [{ role: 'user' as const, content: body.message }];
    const response = await this.aiService.chatCompletion(messages);
    return { response };
  }

  @Post('analyze-memory/:id')
  @ApiOperation({ summary: 'Get AI context for a memory' })
  async analyzeMemory(@Param('id') id: string, @Body() body: { title: string; description?: string }) {
    const context = await this.aiService.generateMemoryContext(body);
    const followUp = await this.aiService.generateFollowUpQuestion(body.description || '');
    return { context, followUp };
  }

  @Post('generate-chapter')
  @ApiOperation({ summary: 'Generate biography chapter' })
  async generateChapter(
    @Body()
    body: {
      timeRange: string;
      events: any[];
      memories: any[];
      relationships: any[];
    },
  ) {
    const chapter = await this.aiService.generateBiographyChapter(body);
    return { chapter };
  }

  @Post('embedding')
  @ApiOperation({ summary: 'Generate text embedding' })
  async generateEmbedding(@Body() body: { text: string }) {
    const embedding = await this.aiService.generateEmbedding(body.text);
    return { embedding };
  }

  @Post('follow-up')
  @ApiOperation({ summary: 'Get AI follow-up question' })
  async getFollowUp(@Body() body: { context: string }) {
    const question = await this.aiService.generateFollowUpQuestion(body.context);
    return { question };
  }
}
