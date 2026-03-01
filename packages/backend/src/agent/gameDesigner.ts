import { OpenRouterClient } from './openRouterClient.js';
import { GameGenerationRequest, GameGenerationResponse, GameDesign } from '../types.js';
import { Logger } from '../utils/logger.js';

const logger = new Logger();

export class GameDesignerAgent {
  private openRouter: OpenRouterClient;
  private games: Map<string, GameGenerationResponse> = new Map();

  constructor() {
    this.openRouter = new OpenRouterClient();
  }

  async generateGame(request: GameGenerationRequest): Promise<GameGenerationResponse> {
    const gameId = `game_${Date.now()}`;

    // Create response object
    const response: GameGenerationResponse = {
      id: gameId,
      status: 'generating',
      design: null,
      createdAt: new Date(),
    };

    // Store in memory
    this.games.set(gameId, response);

    try {
      logger.info(`Starting game generation: ${gameId}`, { concept: request.concept });

      // Step 1: Generate game design
      logger.debug('Step 1: Generating game design...');
      const gameDesign = await this.openRouter.generateGameDesign(request.concept);

      if (!gameDesign || !gameDesign.title) {
        throw new Error('Invalid game design generated');
      }

      response.design = gameDesign as GameDesign;
      logger.info(`Game design created: ${gameDesign.title}`);

      // Step 2: Generate smart contract
      logger.debug('Step 2: Generating smart contract...');
      const contractCode = await this.openRouter.generateSmartContract(gameDesign);
      response.contractCode = contractCode;
      logger.info('Smart contract generated');

      // Step 3: Generate game assets
      logger.debug('Step 3: Generating game assets...');
      const assets = await this.openRouter.generateGameAssets(gameDesign);
      // Store assets in design for now
      (response.design as any).assets = assets;
      logger.info('Game assets generated');

      // Mark as completed
      response.status = 'completed';
      response.completedAt = new Date();

      logger.info(`✨ Game generation completed: ${gameId}`, {
        title: gameDesign.title,
        duration: Date.now() - response.createdAt.getTime(),
      });

      return response;
    } catch (error) {
      logger.error(`Game generation failed: ${gameId}`, { error });
      response.status = 'failed';
      response.error = error instanceof Error ? error.message : 'Unknown error';
      response.completedAt = new Date();
      return response;
    }
  }

  getGame(gameId: string): GameGenerationResponse | undefined {
    return this.games.get(gameId);
  }

  getAllGames(): GameGenerationResponse[] {
    return Array.from(this.games.values());
  }

  deleteGame(gameId: string): boolean {
    return this.games.delete(gameId);
  }
}

// Singleton instance
let instance: GameDesignerAgent;

export function getGameDesignerAgent(): GameDesignerAgent {
  if (!instance) {
    instance = new GameDesignerAgent();
  }
  return instance;
}
