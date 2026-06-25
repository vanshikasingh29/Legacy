import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as AWS from 'aws-sdk';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private s3: AWS.S3;
  private bucketName: string;

  constructor(private config: ConfigService) {
    this.bucketName = this.config.get('S3_BUCKET_NAME') || 'legacy-platform';

    this.s3 = new AWS.S3({
      region: this.config.get('AWS_REGION') || 'us-east-1',
      accessKeyId: this.config.get('AWS_ACCESS_KEY_ID'),
      secretAccessKey: this.config.get('AWS_SECRET_ACCESS_KEY'),
    });
  }

  async uploadFile(
    key: string,
    body: Buffer,
    contentType: string,
  ): Promise<{ url: string; key: string }> {
    this.logger.debug(`Uploading file: ${key}`);

    const params: AWS.S3.PutObjectRequest = {
      Bucket: this.bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
      ServerSideEncryption: 'AES256',
    };

    await this.s3.putObject(params).promise();

    const url = `https://${this.bucketName}.s3.amazonaws.com/${key}`;
    return { url, key };
  }

  async generatePresignedUploadUrl(
    key: string,
    contentType: string,
    expiresIn: number = 3600,
  ): Promise<string> {
    const params = {
      Bucket: this.bucketName,
      Key: key,
      Expires: expiresIn,
      ContentType: contentType,
    };

    return this.s3.getSignedUrlPromise('putObject', params);
  }

  async generatePresignedDownloadUrl(
    key: string,
    expiresIn: number = 3600,
  ): Promise<string> {
    const params = {
      Bucket: this.bucketName,
      Key: key,
      Expires: expiresIn,
    };

    return this.s3.getSignedUrlPromise('getObject', params);
  }

  async deleteFile(key: string): Promise<void> {
    const params = {
      Bucket: this.bucketName,
      Key: key,
    };

    await this.s3.deleteObject(params).promise();
  }

  async getFileMetadata(key: string): Promise<AWS.S3.HeadObjectOutput> {
    const params = {
      Bucket: this.bucketName,
      Key: key,
    };

    return this.s3.headObject(params).promise();
  }

  generateKey(userId: string, type: 'image' | 'video' | 'audio' | 'document', filename: string): string {
    const timestamp = Date.now();
    const sanitized = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
    return `users/${userId}/${type}/${timestamp}-${sanitized}`;
  }

  validateFileType(mimeType: string): { valid: boolean; type: string | null } {
    const allowedTypes: Record<string, string[]> = {
      image: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
      video: ['video/mp4', 'video/webm', 'video/quicktime'],
      audio: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'],
      document: ['application/pdf', 'application/msword', 'text/plain'],
    };

    for (const [type, mimes] of Object.entries(allowedTypes)) {
      if (mimes.includes(mimeType)) {
        return { valid: true, type };
      }
    }

    return { valid: false, type: null };
  }

  async listUserFiles(userId: string, prefix?: string): Promise<string[]> {
    const params: AWS.S3.ListObjectsV2Request = {
      Bucket: this.bucketName,
      Prefix: prefix || `users/${userId}/`,
    };

    const response = await this.s3.listObjectsV2(params).promise();
    return (response.Contents || []).map((obj) => obj.Key || '');
  }
}
