import axios, { AxiosInstance } from 'axios';
import { Logger } from '../utils/logger.js';

const logger = new Logger();

export interface OpenRouterMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface OpenRouterRequest {
  model: string;
  messages: OpenRouterMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
}

export interface OpenRouterResponse {
  id: string;
  model: string;
  choices: Array<{
    finish_reason: string;
    message: OpenRouterMessage;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class OpenRouterClient {
  private client: AxiosInstance;
  private apiKey: string;
  private baseUrl: string = 'https://openrouter.ai/api/v1';

  constructor() {
    this.apiKey = process.env.OPEN_ROUTER_API_KEY || '';

    if (!this.apiKey) {
      throw new Error('OPEN_ROUTER_API_KEY environment variable is required');
    }

    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'Web3 AI Game Engine',
        'Content-Type': 'application/json',
      },
      timeout: 60000,
    });
  }

  async sendMessage(
    messages: OpenRouterMessage[],
    model: string = 'meta-llama/llama-2-70b-chat',
    maxTokens: number = 4000
  ): Promise<string> {
    try {
      logger.debug(`Calling Open Router API with model: ${model}`);

      const response = await this.client.post<OpenRouterResponse>('/chat/completions', {
        model,
        messages,
        temperature: 0.7,
        max_tokens: maxTokens,
        top_p: 0.9,
      });

      const content = response.data.choices[0]?.message?.content;

      if (!content) {
        throw new Error('No response content from Open Router API');
      }

      logger.debug('Received response from Open Router API');
      return content;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        logger.error('Open Router API Error', {
          status: error.response?.status,
          message: error.response?.data,
        });
        throw new Error(`Open Router API Error: ${error.response?.data?.message || error.message}`);
      }
      throw error;
    }
  }

  async generateGameDesign(concept: string): Promise<any> {
    const prompt = `You are a creative game designer. Generate a complete game design for the following concept:

"${concept}"

Provide the response as valid JSON (no markdown, just raw JSON) with the following structure:
{
  "title": "Game Title",
  "description": "Detailed description",
  "genre": "game genre",
  "mechanics": [
    {"name": "mechanic name", "description": "how it works"}
  ],
  "difficulty": "easy|medium|hard",
  "playerCount": "single|multiplayer",
  "estimatedPlayTime": 30,
  "story": "Game story (optional)",
  "rewards": {
    "victory": 100,
    "participation": 10
  }
}`;

    const messages: OpenRouterMessage[] = [
      {
        role: 'system',
        content:
          'You are an expert game designer. Generate creative, balanced, and fun game designs. Always respond with ONLY valid JSON, no additional text or markdown.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ];

    try {
      const response = await this.sendMessage(messages, 'openai/gpt-3.5-turbo');

      // Extract JSON from response (it might contain explanation text)
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        logger.error('Could not find JSON in game design response', { response });
        throw new Error('Could not extract JSON from game design response');
      }

      let gameDesign;
      try {
        gameDesign = JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        logger.error('Failed to parse game design JSON', {
          extractedText: jsonMatch[0].substring(0, 500),
          parseError: parseError instanceof Error ? parseError.message : 'Unknown parse error'
        });
        throw new Error('Invalid JSON format in game design response');
      }

      if (!gameDesign.title) {
        throw new Error('Game design missing required title field');
      }

      logger.info('Game design generated successfully', { title: gameDesign.title });
      return gameDesign;
    } catch (error) {
      logger.error('Error generating game design', {
        error: error instanceof Error ? error.message : 'Unknown error',
        concept: concept.substring(0, 100)
      });
      throw error;
    }
  }

  async generateSmartContract(gameDesign: any): Promise<string> {
    const prompt = `You are a Solidity smart contract expert. Generate a Solidity smart contract for the following game design:

Game Title: ${gameDesign.title}
Description: ${gameDesign.description}
Game Mechanics: ${JSON.stringify(gameDesign.mechanics)}
Victory Reward: ${gameDesign.rewards?.victory || 100}
Participation Reward: ${gameDesign.rewards?.participation || 10}

Generate a Solidity contract that:
1. Manages game state and player progress
2. Tracks rewards and player scores
3. Allows players to claim rewards
4. Emits events for game state changes
5. Is secure and follows best practices

Provide ONLY the Solidity code, no explanation.`;

    const messages: OpenRouterMessage[] = [
      {
        role: 'system',
        content:
          'You are an expert Solidity developer. Generate secure, well-structured smart contracts.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ];

    try {
      const response = await this.sendMessage(messages, 'openai/gpt-3.5-turbo', 3000);
      logger.info('Smart contract generated successfully');
      return response;
    } catch (error) {
      logger.error('Error generating smart contract', { error });
      throw error;
    }
  }

  async generateGameAssets(gameDesign: any): Promise<any> {
    const prompt = `You are a talented game artist and UI designer. Generate visual descriptions and asset specifications for the following game:

Game Title: ${gameDesign.title}
Description: ${gameDesign.description}
Genre: ${gameDesign.genre}
Color Scheme: Recommend a color palette
Visual Style: Technical description

Provide as JSON ONLY (no markdown or explanation):
{
  "colorPalette": ["#hex1", "#hex2", ...],
  "visualStyle": "ASCII art or description",
  "assetDescriptions": {
    "player": "description",
    "enemy": "description",
    "environment": "description"
  },
  "uiLayout": "description of UI layout"
}`;

    const messages: OpenRouterMessage[] = [
      {
        role: 'system',
        content: 'You are an expert game artist and UI designer. Always respond with ONLY valid JSON, no additional text.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ];

    try {
      const response = await this.sendMessage(messages);

      // Extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        logger.error('Could not find JSON in assets response', { response });
        throw new Error('Could not extract JSON from assets response');
      }

      let assets;
      try {
        assets = JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        logger.error('Failed to parse assets JSON', {
          extractedText: jsonMatch[0].substring(0, 500),
          parseError: parseError instanceof Error ? parseError.message : 'Unknown parse error'
        });
        throw new Error('Invalid JSON format in assets response');
      }

      logger.info('Game assets generated successfully');
      return assets;
    } catch (error) {
      logger.error('Error generating game assets', {
        error: error instanceof Error ? error.message : 'Unknown error',
        gameTitle: gameDesign.title
      });
      throw error;
    }
  }
}
