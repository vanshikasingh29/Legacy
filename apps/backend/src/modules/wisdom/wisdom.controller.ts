import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WisdomService } from './wisdom.service';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CurrentUser, CurrentUserData } from '../../common/decorators/current-user.decorator';

@ApiTags('Wisdom')
@ApiBearerAuth()
@Controller('wisdom')
@UseGuards(AuthGuard)
export class WisdomController {
  constructor(private wisdomService: WisdomService) {}

  @Post()
  @ApiOperation({ summary: 'Create a wisdom entry' })
  async create(
    @CurrentUser() user: CurrentUserData,
    @Body()
    data: {
      promptQuestion: string;
      lessonLearned?: string;
      advice?: string;
      reflection?: string;
      tags?: string[];
    },
  ) {
    return this.wisdomService.create(user.id, data);
  }

  @Get()
  @ApiOperation({ summary: 'Get all wisdom entries' })
  async findAll(@CurrentUser() user: CurrentUserData) {
    return this.wisdomService.findAll(user.id);
  }

  @Get('prompts')
  @ApiOperation({ summary: 'Get journaling prompts' })
  async getPrompts(@Query('index') index?: number) {
    if (index !== undefined) {
      return { prompt: this.wisdomService.getMonthlyPrompt(index) };
    }
    return { prompts: this.wisdomService.getAllPrompts() };
  }

  @Get('prompt/current')
  @ApiOperation({ summary: 'Get current month prompt' })
  async getCurrentPrompt() {
    return { prompt: this.wisdomService.getMonthlyPrompt() };
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get wisdom entries statistics' })
  async getStats(@CurrentUser() user: CurrentUserData) {
    return this.wisdomService.getWisdomStats(user.id);
  }

  @Get('month/:year/:month')
  @ApiOperation({ summary: 'Get entries by month' })
  async findByMonth(
    @CurrentUser() user: CurrentUserData,
    @Param('year') year: number,
    @Param('month') month: number,
  ) {
    return this.wisdomService.findByMonth(user.id, year, month);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get wisdom entry by ID' })
  async findById(@Param('id') id: string) {
    return this.wisdomService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a wisdom entry' })
  async update(
    @Param('id') id: string,
    @Body() data: Partial<{ lessonLearned: string; advice: string; reflection: string }>,
  ) {
    return this.wisdomService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a wisdom entry' })
  async delete(@Param('id') id: string) {
    await this.wisdomService.delete(id);
    return { success: true };
  }
}
