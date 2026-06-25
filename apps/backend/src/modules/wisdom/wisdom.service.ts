import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { WisdomEntry } from '@prisma/client';

@Injectable()
export class WisdomService {
  constructor(private prisma: PrismaService) {}

  // Monthly journaling prompts
  private readonly prompts = [
    'What did you learn this month that surprised you?',
    'What advice would you give to your younger self?',
    'What moment are you most grateful for this year?',
    'How have you grown through challenges you faced?',
    'What tradition or value do you want to pass down?',
    'Describe a moment when you felt truly alive.',
    'What lesson did you learn from a mistake?',
    'Who has been most influential in your life and why?',
    'What would you want your grandchildren to know about you?',
    'How do you want to be remembered?',
    'What has been your greatest achievement so far?',
    'What brings you the most joy and why?',
  ];

  async create(
    userId: string,
    data: {
      promptQuestion: string;
      lessonLearned?: string;
      advice?: string;
      reflection?: string;
      tags?: string[];
    },
  ): Promise<WisdomEntry> {
    return this.prisma.wisdomEntry.create({
      data: {
        userId,
        promptQuestion: data.promptQuestion,
        lessonLearned: data.lessonLearned,
        advice: data.advice,
        reflection: data.reflection,
        tags: data.tags || [],
      },
    });
  }

  async findAll(userId: string, options?: { limit?: number; offset?: number }) {
    return this.prisma.wisdomEntry.findMany({
      where: { userId },
      take: options?.limit || 50,
      skip: options?.offset || 0,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByMonth(userId: string, year: number, month: number) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);
    return this.prisma.wisdomEntry.findMany({
      where: {
        userId,
        createdAt: { gte: startDate, lte: endDate },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<WisdomEntry | null> {
    return this.prisma.wisdomEntry.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<WisdomEntry>): Promise<WisdomEntry> {
    return this.prisma.wisdomEntry.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.wisdomEntry.delete({ where: { id } });
  }

  getMonthlyPrompt(index?: number): string {
    if (index !== undefined && index >= 0 && index < this.prompts.length) {
      return this.prompts[index];
    }
    const monthIndex = new Date().getMonth();
    return this.prompts[monthIndex];
  }

  getAllPrompts(): string[] {
    return this.prompts;
  }

  async getWisdomStats(userId: string) {
    const entries = await this.prisma.wisdomEntry.count({ where: { userId } });
    const tags = await this.prisma.wisdomEntry.findMany({
      where: { userId },
      select: { tags: true },
    });
    const allTags = tags.flatMap((t) => t.tags as string[]);
    const uniqueTags = [...new Set(allTags)];

    return {
      totalEntries: entries,
      uniqueTags: uniqueTags.length,
      tags: uniqueTags,
    };
  }
}
