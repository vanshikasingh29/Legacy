import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Relationship } from '@prisma/client';

@Injectable()
export class RelationshipsService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: string,
    data: {
      personName: string;
      type: string;
      photoUrl?: string;
      notes?: string;
      startDate?: Date;
      endDate?: Date;
    },
  ): Promise<Relationship> {
    return this.prisma.relationship.create({
      data: {
        userId,
        personName: data.personName,
        type: data.type,
        photoUrl: data.photoUrl,
        notes: data.notes,
        startDate: data.startDate,
        endDate: data.endDate,
        metadata: {},
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.relationship.findMany({
      where: { userId },
      orderBy: { personName: 'asc' },
    });
  }

  async findByType(userId: string, type: string) {
    return this.prisma.relationship.findMany({
      where: { userId, type },
      orderBy: { personName: 'asc' },
    });
  }

  async findById(id: string): Promise<Relationship | null> {
    return this.prisma.relationship.findUnique({
      where: { id },
      include: {
        memories: {
          include: { memory: true },
        },
      },
    });
  }

  async getLinkedMemories(relationshipId: string) {
    return this.prisma.memoryRelation.findMany({
      where: { relationshipId },
      include: { memory: true },
    });
  }

  async linkMemory(relationshipId: string, memoryId: string, role?: string) {
    return this.prisma.memoryRelation.create({
      data: {
        relationshipId,
        memoryId,
        role,
      },
    });
  }

  async unlinkMemory(relationshipId: string, memoryId: string) {
    await this.prisma.memoryRelation.delete({
      where: {
        relationshipId_memoryId: { relationshipId, memoryId },
      },
    });
  }

  async update(id: string, data: Partial<Relationship>): Promise<Relationship> {
    const relationship = await this.findById(id);
    if (!relationship) {
      throw new NotFoundException('Relationship not found');
    }
    return this.prisma.relationship.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.relationship.delete({ where: { id } });
  }

  async getRelationshipNetwork(userId: string) {
    const relationships = await this.findAll(userId);
    const network = relationships.map((r) => ({
      id: r.id,
      name: r.personName,
      type: r.type,
      photoUrl: r.photoUrl,
    }));
    return network;
  }
}
