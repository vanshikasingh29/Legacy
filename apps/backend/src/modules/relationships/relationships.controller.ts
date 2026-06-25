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
import { RelationshipsService } from './relationships.service';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CurrentUser, CurrentUserData } from '../../common/decorators/current-user.decorator';

@ApiTags('Relationships')
@ApiBearerAuth()
@Controller('relationships')
@UseGuards(AuthGuard)
export class RelationshipsController {
  constructor(private relationshipsService: RelationshipsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a relationship' })
  async create(
    @CurrentUser() user: CurrentUserData,
    @Body()
    data: {
      personName: string;
      type: string;
      photoUrl?: string;
      notes?: string;
      startDate?: string;
      endDate?: string;
    },
  ) {
    return this.relationshipsService.create(user.id, {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    });
  }

  @Get()
  @ApiOperation({ summary: 'Get all relationships' })
  async findAll(@CurrentUser() user: CurrentUserData) {
    return this.relationshipsService.findAll(user.id);
  }

  @Get('network')
  @ApiOperation({ summary: 'Get relationship network' })
  async getNetwork(@CurrentUser() user: CurrentUserData) {
    return this.relationshipsService.getRelationshipNetwork(user.id);
  }

  @Get('type/:type')
  @ApiOperation({ summary: 'Get relationships by type' })
  async findByType(
    @CurrentUser() user: CurrentUserData,
    @Param('type') type: string,
  ) {
    return this.relationshipsService.findByType(user.id, type);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get relationship by ID' })
  async findById(@Param('id') id: string) {
    return this.relationshipsService.findById(id);
  }

  @Get(':id/memories')
  @ApiOperation({ summary: 'Get memories linked to a relationship' })
  async getMemories(@Param('id') id: string) {
    return this.relationshipsService.getLinkedMemories(id);
  }

  @Post(':id/memories/:memoryId')
  @ApiOperation({ summary: 'Link a memory to a relationship' })
  async linkMemory(
    @Param('id') id: string,
    @Param('memoryId') memoryId: string,
    @Body('role') role?: string,
  ) {
    return this.relationshipsService.linkMemory(id, memoryId, role);
  }

  @Delete(':id/memories/:memoryId')
  @ApiOperation({ summary: 'Unlink a memory from a relationship' })
  async unlinkMemory(
    @Param('id') id: string,
    @Param('memoryId') memoryId: string,
  ) {
    await this.relationshipsService.unlinkMemory(id, memoryId);
    return { success: true };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a relationship' })
  async update(
    @Param('id') id: string,
    @Body() data: Partial<{ personName: string; type: string; notes: string }>,
  ) {
    return this.relationshipsService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a relationship' })
  async delete(@Param('id') id: string) {
    await this.relationshipsService.delete(id);
    return { success: true };
  }
}
