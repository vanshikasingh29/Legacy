import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Delete,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { MemoriesService } from './memories.service';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CurrentUser, CurrentUserData } from '../../common/decorators/current-user.decorator';

@ApiTags('Memories')
@ApiBearerAuth()
@Controller('memories')
@UseGuards(AuthGuard)
export class MemoriesController {
  constructor(private memoriesService: MemoriesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new memory' })
  async create(
    @CurrentUser() user: CurrentUserData,
    @Body()
    data: {
      title: string;
      description?: string;
      mediaUrl?: string;
      mediaType?: string;
      emotion?: string;
      location?: string;
      date: string;
      tags?: string[];
    },
  ) {
    return this.memoriesService.create(user.id, {
      ...data,
      date: new Date(data.date),
    });
  }

  @Get()
  @ApiOperation({ summary: 'Get all memories for current user' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  async findAll(
    @CurrentUser() user: CurrentUserData,
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ) {
    return this.memoriesService.findAll(user.id, { limit, offset });
  }

  @Get('tag/:tag')
  @ApiOperation({ summary: 'Get memories by tag' })
  async findByTag(@CurrentUser() user: CurrentUserData, @Param('tag') tag: string) {
    return this.memoriesService.findByTag(user.id, tag);
  }

  @Get('emotion/:emotion')
  @ApiOperation({ summary: 'Get memories by emotion' })
  async findByEmotion(
    @CurrentUser() user: CurrentUserData,
    @Param('emotion') emotion: string,
  ) {
    return this.memoriesService.findByEmotion(user.id, emotion);
  }

  @Get('year/:year')
  @ApiOperation({ summary: 'Get memories by year' })
  async findByYear(@CurrentUser() user: CurrentUserData, @Param('year') year: number) {
    return this.memoriesService.getMemoryTimelineByYear(user.id, year);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get memory by ID' })
  async findById(@Param('id') id: string) {
    return this.memoriesService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a memory' })
  async update(@Param('id') id: string, @Body() data: Partial<{ title: string; description: string }>) {
    return this.memoriesService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a memory' })
  async delete(@Param('id') id: string) {
    await this.memoriesService.delete(id);
    return { success: true };
  }
}
