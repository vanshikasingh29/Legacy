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
import { FutureMessagesService } from './future-messages.service';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CurrentUser, CurrentUserData } from '../../common/decorators/current-user.decorator';

@ApiTags('Future Messages')
@ApiBearerAuth()
@Controller('future-messages')
@UseGuards(AuthGuard)
export class FutureMessagesController {
  constructor(private futureMessagesService: FutureMessagesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a future message' })
  async create(
    @CurrentUser() user: CurrentUserData,
    @Body()
    data: {
      recipient: string;
      recipientName?: string;
      subject?: string;
      messageText: string;
      mediaUrl?: string;
      unlockDate: string;
    },
  ) {
    return this.futureMessagesService.create(user.id, {
      ...data,
      unlockDate: new Date(data.unlockDate),
    });
  }

  @Get()
  @ApiOperation({ summary: 'Get all future messages' })
  async findAll(@CurrentUser() user: CurrentUserData) {
    return this.futureMessagesService.findAll(user.id);
  }

  @Get('locked')
  @ApiOperation({ summary: 'Get locked messages' })
  async findLocked(@CurrentUser() user: CurrentUserData) {
    return this.futureMessagesService.findLocked(user.id);
  }

  @Get('unlocked')
  @ApiOperation({ summary: 'Get unlocked messages' })
  async findUnlocked(@CurrentUser() user: CurrentUserData) {
    return this.futureMessagesService.findUnlocked(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get message by ID' })
  async findById(@Param('id') id: string) {
    return this.futureMessagesService.findById(id);
  }

  @Get(':id/countdown')
  @ApiOperation({ summary: 'Get countdown until unlock' })
  async getCountdown(@Param('id') id: string) {
    return this.futureMessagesService.getCountdown(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a message' })
  async update(
    @Param('id') id: string,
    @Body() data: Partial<{ messageText: string; unlockDate: string }>,
  ) {
    const updateData: any = data;
    if (data.unlockDate) {
      updateData.unlockDate = new Date(data.unlockDate);
    }
    return this.futureMessagesService.update(id, updateData);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a message' })
  async delete(@Param('id') id: string) {
    await this.futureMessagesService.delete(id);
    return { success: true };
  }
}
