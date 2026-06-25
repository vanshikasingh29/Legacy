import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../common/prisma/prisma.service';

interface VectorSearchResult {
  id: string;
  score: number;
  metadata?: Record<string, any>;
}

interface LocalVectorIndex {
  id: string;
  embedding: number[];
  memoryId: string;
}

@Injectable()
export class VectorService {
  private readonly logger = new Logger(VectorService.name);
  private localIndex: LocalVectorIndex[] = [];
  private readonly similarityThreshold = 0.75;

  constructor(
    private config: ConfigService,
    private prisma: PrismaService,
  ) {
    // In production, we would initialize:
    // this.pineconeClient = new Pinecone({ apiKey: config.get('PINECONE_API_KEY') });
    // this.index = this.pineconeClient.Index(config.get('PINECONE_INDEX'));
  }

  async initializeLocalIndex(userId: string): Promise<void> {
    this.logger.debug('Initializing local vector index');

    // Load embeddings from database
    const embeddings = await this.prisma.memoryEmbedding.findMany({
      where: { memory: { userId } },
    });

    this.localIndex = embeddings
      .filter((e) => e.embedding)
      .map((e) => ({
        id: e.id,
        embedding: e.embedding as number[],
        memoryId: e.memoryId,
      }));

    this.logger.debug(`Loaded ${this.localIndex.length} vectors into local index`);
  }

  async upsertEmbedding(
    memoryId: string,
    embedding: number[],
    metadata?: Record<string, any>,
  ): Promise<void> {
    await this.prisma.memoryEmbedding.upsert({
      where: { memoryId },
      create: {
        memoryId,
        embedding: embedding as any,
        model: 'text-embedding-3-small',
      },
      update: {
        embedding: embedding as any,
        model: 'text-embedding-3-small',
      },
    });

    // Update local index
    this.localIndex = this.localIndex.filter((v) => v.memoryId !== memoryId);
    this.localIndex.push({
      id: memoryId,
      embedding,
      memoryId,
    });

    this.logger.debug(`Upserted embedding for memory: ${memoryId}`);
  }

  async searchSimilar(
    queryEmbedding: number[],
    topK: number = 10,
    userId?: string,
  ): Promise<VectorSearchResult[]> {
    if (userId) {
      await this.initializeLocalIndex(userId);
    }

    const results: VectorSearchResult[] = this.localIndex
      .map((item) => ({
        id: item.id,
        memoryId: item.memoryId,
        score: this.cosineSimilarity(queryEmbedding, item.embedding),
      }))
      .filter((r) => r.score >= this.similarityThreshold)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);

    return results.map((r) => ({
      id: r.id,
      score: r.score,
      metadata: { memoryId: r.memoryId },
    }));
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) return 0;

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  async semanticSearch(
    query: string,
    userId: string,
    embeddingFn: (text: string) => Promise<number[]>,
  ): Promise<{ memoryId: string; score: number }[]> {
    const queryEmbedding = await embeddingFn(query);
    const results = await this.searchSimilar(queryEmbedding, 10, userId);

    return results.map((r) => ({
      memoryId: r.metadata?.memoryId || r.id,
      score: r.score,
    }));
  }

  async searchMemories(
    query: string,
    userId: string,
    getEmbedding: (text: string) => Promise<number[]>,
  ): Promise<any[]> {
    const matchingIds = await this.semanticSearch(query, userId, getEmbedding);

    if (matchingIds.length === 0) return [];

    const memories = await this.prisma.memory.findMany({
      where: { id: { in: matchingIds.map((m) => m.memoryId) } },
    });

    return matchingIds
      .map((m) => ({
        memory: memories.find((mem) => mem.id === m.memoryId),
        score: m.score,
      }))
      .filter((m) => m.memory);
  }

  async deleteEmbedding(memoryId: string): Promise<void> {
    await this.prisma.memoryEmbedding.delete({
      where: { memoryId },
    });

    this.localIndex = this.localIndex.filter((v) => v.memoryId !== memoryId);
  }
}
