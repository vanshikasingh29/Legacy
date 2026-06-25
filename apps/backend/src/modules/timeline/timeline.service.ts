import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { TimelineEvent } from '@prisma/client';

@Injectable()
export class TimelineService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: string,
    data: {
      type: string;
      title: string;
      description?: string;
      date: Date;
      linkedMemoryId?: string;
      icon?: string;
      color?: string;
    },
  ): Promise<TimelineEvent> {
    return this.prisma.timelineEvent.create({
      data: {
        userId,
        type: data.type,
        title: data.title,
        description: data.description,
        date: data.date,
        linkedMemoryId: data.linkedMemoryId,
        icon: data.icon,
        color: data.color,
        metadata: {},
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.timelineEvent.findMany({
      where: { userId },
      orderBy: { date: 'asc' },
      include: { memory: true },
    });
  }

  async findByType(userId: string, type: string) {
    return this.prisma.timelineEvent.findMany({
      where: { userId, type },
      orderBy: { date: 'asc' },
    });
  }

  async findById(id: string): Promise<TimelineEvent | null> {
    return this.prisma.timelineEvent.findUnique({
      where: { id },
      include: { memory: true },
    });
  }

  async update(id: string, data: Partial<TimelineEvent>): Promise<TimelineEvent> {
    const event = await this.findById(id);
    if (!event) {
      throw new NotFoundException('Timeline event not found');
    }
    return this.prisma.timelineEvent.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.timelineEvent.delete({ where: { id } });
  }

  async getTimelineByDecade(userId: string, startDecade: number) {
    const startDate = new Date(startDecade, 0, 1);
    const endDate = new Date(startDecade + 9, 11, 31, 23, 59, 59);
    return this.prisma.timelineEvent.findMany({
      where: {
        userId,
        date: { gte: startDate, lte: endDate },
      },
      orderBy: { date: 'asc' },
    });
  }

  async getEventTypes(userId: string): Promise<string[]> {
    const events = await this.prisma.timelineEvent.findMany({
      where: { userId },
      select: { type: true },
      distinct: ['type'],
    });
    return events.map((e) => e.type);
  }
}
