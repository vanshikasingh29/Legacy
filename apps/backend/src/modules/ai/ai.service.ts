import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionResponse {
  choices: { message: { content: string } }[];
}

interface EmbeddingResponse {
  data: { embedding: number[] }[];
}

@Injectable()
export class AIService {
  private readonly logger = new Logger(AIService.name);
  private openaiClient: any;
  private model: string = 'gpt-4';

  constructor(private config: ConfigService) {
    // Initialize OpenAI client - stub for actual implementation
    // In production, we would do:
    // this.openaiClient = new OpenAI({ apiKey: this.config.get('OPENAI_API_KEY') });
  }

  async chatCompletion(messages: ChatMessage[], options?: { model?: string; temperature?: number }): Promise<string> {
    const model = options?.model || this.model;
    const temperature = options?.temperature || 0.7;

    this.logger.debug(`Chat completion request with model: ${model}`);

    // Stub implementation - in production:
    // const response = await this.openaiClient.chat.completions.create({
    //   model,
    //   messages,
    //   temperature,
    // });
    // return response.choices[0].message.content;

    // Return a contextual AI response based on the user's input
    const lastMessage = messages[messages.length - 1]?.content || '';
    return this.generateContextualResponse(lastMessage);
  }

  private generateContextualResponse(input: string): string {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('memory') || lowerInput.includes('remember')) {
      return 'This memory seems meaningful. Can you tell me more about who was present during this moment? What emotions do you associate with this memory?';
    }

    if (lowerInput.includes('family') || lowerInput.includes('mother') || lowerInput.includes('father')) {
      return 'Family connections are at the heart of our legacy. What values did this person pass down to you? How have they shaped who you are today?';
    }

    if (lowerInput.includes('life') || lowerInput.includes('journey')) {
      return 'Your life journey is unique. What milestone would you like to explore first? Perhaps a moment of triumph, growth, or transformation?';
    }

    if (lowerInput.includes('advice') || lowerInput.includes('wisdom')) {
      return 'Wisdom comes from lived experience. What lesson would you most want future generations to learn from your story?';
    }

    return 'Tell me more about this moment in your life. Who was there with you? What made it significant? What emotions does it bring up for you now?';
  }

  async generateEmbedding(text: string): Promise<number[]> {
    this.logger.debug('Generating embedding for text');

    // Stub implementation - in production:
    // const response = await this.openaiClient.embeddings.create({
    //   model: 'text-embedding-3-small',
    //   input: text,
    // });
    // return response.data[0].embedding;

    // Return a mock embedding vector
    return Array.from({ length: 1536 }, () => Math.random() * 2 - 1);
  }

  async generateMemoryContext(memory: {
    title: string;
    description?: string;
    tags?: string[];
  }): Promise<string> {
    const systemPrompt = `You are a compassionate AI assistant helping people preserve their life stories and memories.
Your role is to ask thoughtful, gentle questions that help people explore the emotional depth of their memories.
Be warm, empathetic, and curious. Help them discover meaning in their experiences.`;

    const userPrompt = memory.description
      ? `Help me understand this memory: "${memory.title}". ${memory.description}`
      : `Help me understand this memory: "${memory.title}"`;

    return this.chatCompletion([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ]);
  }

  async generateFollowUpQuestion(context: string): Promise<string> {
    const prompts = [
      "Who else was present during this moment?",
      "What sounds, smells, or sensations do you associate with this memory?",
      "How did this experience change you or your perspective?",
      "What would you want future generations to know about this moment?",
      "What emotions come up when you think about this memory now?",
      "Is there a lesson from this experience that has stayed with you?",
    ];

    return prompts[Math.floor(Math.random() * prompts.length)];
  }

  async generateBiographyChapter(data: {
    timeRange: string;
    events: any[];
    memories: any[];
    relationships: any[];
  }): Promise<string> {
    const systemPrompt = `You are an expert biographer helping create beautiful, narrative life stories.
Your writing should be warm, engaging, and capture the essence of human experience.
Write in a literary but accessible style, weaving together moments into a cohesive narrative.`;

    const userPrompt = `Write a biographical chapter covering ${data.timeRange}.
Events to include: ${JSON.stringify(data.events.map(e => e.title))}
Key memories: ${JSON.stringify(data.memories.map(m => m.title))}
Important people: ${JSON.stringify(data.relationships.map(r => r.personName))}`;

    return this.chatCompletion([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ]);
  }

  async generateSummary(content: string): Promise<string> {
    const systemPrompt = 'Summarize the following content concisely while preserving key emotional details:';

    return this.chatCompletion([
      { role: 'system', content: systemPrompt },
      { role: 'user', content },
    ], { temperature: 0.3 });
  }

  async extractEntities(text: string): Promise<{ people: string[]; places: string[]; dates: string[] }> {
    // Stub for entity extraction - in production would use NER
    return {
      people: [],
      places: [],
      dates: [],
    };
  }
}
