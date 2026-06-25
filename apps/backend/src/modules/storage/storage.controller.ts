import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { StorageService } from './storage.service';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CurrentUser, CurrentUserData } from '../../common/decorators/current-user.decorator';

@ApiTags('Storage')
@ApiBearerAuth()
@Controller('storage')
@UseGuards(AuthGuard)
export class StorageController {
  constructor(private storageService: StorageService) {}

  @Post('upload-url')
  @ApiOperation({ summary: 'Generate pre-signed upload URL' })
  async getUploadUrl(
    @CurrentUser() user: CurrentUserData,
    @Body() body: { filename: string; contentType: string },
  ) {
    const validation = this.storageService.validateFileType(body.contentType);
    if (!validation.valid) {
      return { error: 'Invalid file type' };
    }

    const key = this.storageService.generateKey(
      user.id,
      validation.type as any,
      body.filename,
    );

    const url = await this.storageService.generatePresignedUploadUrl(key, body.contentType);
    return { url, key };
  }

  @Post('download-url')
  @ApiOperation({ summary: 'Generate pre-signed download URL' })
  async getDownloadUrl(@Body() body: { key: string }) {
    const url = await this.storageService.generatePresignedDownloadUrl(body.key);
    return { url };
  }

  @Delete('file/:key')
  @ApiOperation({ summary: 'Delete a file' })
  async deleteFile(
    @Param('key') key: string,
  ) {
    await this.storageService.deleteFile(key);
    return { success: true };
  }

  @Get('list')
  @ApiOperation({ summary: 'List user files' })
  async listFiles(
    @CurrentUser() user: CurrentUserData,
  ) {
    const files = await this.storageService.listUserFiles(user.id);
    return { files };
  }

  @Post('validate')
  @ApiOperation({ summary: 'Validate file type' })
  async validateType(@Body() body: { mimeType: string }) {
    return this.storageService.validateFileType(body.mimeType);
  }
}
