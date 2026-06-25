import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TimelineService } from './timeline.service';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CurrentUser, CurrentUserData } from '../../common/decorators/current-user.decorator';

@ApiTags('Timeline')
@ApiBearerAuth()
@Controller('timeline')
@UseGuards(AuthGuard)
export class TimelineController {
  constructor(private timelineService: TimelineService) {}

  @Post()
  @ApiOperation({ summary: 'Create a timeline event' })
  async create(
    @CurrentUser() user: CurrentUserData,
    @Body()
    data: {
      type: string;
      title: string;
      description?: string;
      date: string;
      linkedMemoryId?: string;
      icon?: string;
      color?: string;
    },
  ) {
    return this.timelineService.create(user.id, {
      ...data,
      date: new Date(data.date),
    });
  }

  @Get()
  @ApiOperation({ summary: 'Get all timeline events' })
  async findAll(@CurrentUser() user: CurrentUserData) {
    return this.timelineService.findAll(user.id);
  }

  @Get('types')
  @ApiOperation({ summary: 'Get unique event types' })
  async getTypes(@CurrentUser() user: CurrentUserData) {
    return this.timelineService.getEventTypes(user.id);
  }

  @Get('decade/:startYear')
  @ApiOperation({ summary: 'Get timeline by decade' })
  async findByDecade(
    @CurrentUser() user: CurrentUserData,
    @Param('startYear') startYear: number,
  ) {
    return this.timelineService.getTimelineByDecade(user.id, startYear);
  }

  @Get('type/:type')
  @ApiOperation({ summary: 'Get events by type' })
  async findByType(
    @CurrentUser() user: CurrentUserData,
    @Param('type') type: string,
  ) {
    return this.timelineService.findByType(user.id, type);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get event by ID' })
  async findById(@Param('id') id: string) {
    return this.timelineService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a timeline event' })
  async update(
    @Param('id') id: string,
    @Body() data: Partial<{ title: string; description: string }>,
  ) {
    return this.timelineService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a timeline event' })
  async delete(@Param('id') id: string) {
    await this.timelineService.delete(id);
    return { success: true };
  }
}
