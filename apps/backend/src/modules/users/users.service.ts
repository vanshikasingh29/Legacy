import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        memories: { take: 5, orderBy: { date: 'desc' } },
        timelineEvents: { take: 5, orderBy: { date: 'desc' } },
      },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findByAuthId(authId: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { authId } });
  }

  async create(data: {
    name: string;
    email: string;
    authId?: string;
    values?: string[];
  }): Promise<User> {
    return this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        authId: data.authId,
        values: data.values || [],
      },
    });
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async getDashboardStats(userId: string) {
    const [memoriesCount, timelineCount, relationshipsCount, wisdomCount, messagesCount] =
      await Promise.all([
        this.prisma.memory.count({ where: { userId } }),
        this.prisma.timelineEvent.count({ where: { userId } }),
        this.prisma.relationship.count({ where: { userId } }),
        this.prisma.wisdomEntry.count({ where: { userId } }),
        this.prisma.futureMessage.count({ where: { userId, status: 'locked' } }),
      ]);

    return {
      memories: memoriesCount,
      milestones: timelineCount,
      connections: relationshipsCount,
      wisdomEntries: wisdomCount,
      pendingMessages: messagesCount,
    };
  }
}
