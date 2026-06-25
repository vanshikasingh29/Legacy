import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Memory } from '@prisma/client';

@Injectable()
export class MemoriesService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: string,
    data: {
      title: string;
      description?: string;
      mediaUrl?: string;
      mediaType?: string;
      emotion?: string;
      location?: string;
      date: Date;
      tags?: string[];
      metadata?: Record<string, any>;
    },
  ): Promise<Memory> {
    return this.prisma.memory.create({
      data: {
        userId,
        title: data.title,
        description: data.description,
        mediaUrl: data.mediaUrl,
        mediaType: data.mediaType,
        emotion: data.emotion,
        location: data.location,
        date: data.date,
        tags: data.tags || [],
        metadata: data.metadata || {},
      },
    });
  }

  async findAll(userId: string, options?: { limit?: number; offset?: number }) {
    return this.prisma.memory.findMany({
      where: { userId },
      take: options?.limit || 20,
      skip: options?.offset || 0,
      orderBy: { date: 'desc' },
      include: {
        timelineEvents: true,
      },
    });
  }

  async findById(id: string): Promise<Memory | null> {
    const memory = await this.prisma.memory.findUnique({
      where: { id },
      include: {
        timelineEvents: true,
      },
    });
    return memory;
  }

  async findByTag(userId: string, tag: string) {
    return this.prisma.memory.findMany({
      where: {
        userId,
        tags: { has: tag },
      },
      orderBy: { date: 'desc' },
    });
  }

  async findByEmotion(userId: string, emotion: string) {
    return this.prisma.memory.findMany({
      where: { userId, emotion },
      orderBy: { date: 'desc' },
    });
  }

  async findByDateRange(userId: string, startDate: Date, endDate: Date) {
    return this.prisma.memory.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: { date: 'asc' },
    });
  }

  async update(id: string, data: Partial<Memory>): Promise<Memory> {
    const memory = await this.findById(id);
    if (!memory) {
      throw new NotFoundException('Memory not found');
    }
    return this.prisma.memory.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.memory.delete({ where: { id } });
  }

  async getMemoryTimelineByYear(userId: string, year: number) {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31, 23, 59, 59);
    return this.findByDateRange(userId, startDate, endDate);
  }
}
