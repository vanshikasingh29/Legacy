import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { FutureMessage } from '@prisma/client';

@Injectable()
export class FutureMessagesService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: string,
    data: {
      recipient: string;
      recipientName?: string;
      subject?: string;
      messageText: string;
      mediaUrl?: string;
      unlockDate: Date;
    },
  ): Promise<FutureMessage> {
    return this.prisma.futureMessage.create({
      data: {
        userId,
        recipient: data.recipient,
        recipientName: data.recipientName,
        subject: data.subject,
        messageText: data.messageText,
        mediaUrl: data.mediaUrl,
        unlockDate: data.unlockDate,
        status: 'locked',
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.futureMessage.findMany({
      where: { userId },
      orderBy: { unlockDate: 'asc' },
    });
  }

  async findLocked(userId: string) {
    return this.prisma.futureMessage.findMany({
      where: { userId, status: 'locked' },
      orderBy: { unlockDate: 'asc' },
    });
  }

  async findUnlocked(userId: string) {
    return this.prisma.futureMessage.findMany({
      where: { userId, status: 'unlocked' },
      orderBy: { unlockDate: 'desc' },
    });
  }

  async findById(id: string): Promise<FutureMessage | null> {
    return this.prisma.futureMessage.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<FutureMessage>): Promise<FutureMessage> {
    const message = await this.findById(id);
    if (!message) {
      throw new NotFoundException('Future message not found');
    }
    return this.prisma.futureMessage.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.futureMessage.delete({ where: { id } });
  }

  async unlockExpiredMessages(): Promise<FutureMessage[]> {
    const now = new Date();
    return this.prisma.futureMessage.updateMany({
      where: {
        status: 'locked',
        unlockDate: { lte: now },
      },
      data: { status: 'unlocked' },
    }).then(async () => {
      return this.prisma.futureMessage.findMany({
        where: { status: 'unlocked' },
      });
    });
  }

  async getCountdown(id: string): Promise<{ days: number; hours: number; minutes: number; isUnlocked: boolean }> {
    const message = await this.findById(id);
    if (!message) {
      throw new NotFoundException('Message not found');
    }

    const now = new Date();
    const diff = message.unlockDate.getTime() - now.getTime();
    const isUnlocked = message.status === 'unlocked' || diff <= 0;

    if (isUnlocked) {
      return { days: 0, hours: 0, minutes: 0, isUnlocked: true };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return { days, hours, minutes, isUnlocked };
  }
}
