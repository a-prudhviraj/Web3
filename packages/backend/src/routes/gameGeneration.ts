import { Router, Request, Response, NextFunction } from 'express';
import { getGameDesignerAgent } from '../agent/gameDesigner.js';
import { GameGenerationRequest } from '../types.js';
import { AppError } from '../utils/errorHandler.js';
import { Logger } from '../utils/logger.js';

const router = Router();
const logger = new Logger();

// POST /api/games/generate - Generate a new game
router.post(
  '/generate',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { concept, gameType, targetAudience } = req.body as GameGenerationRequest;

      if (!concept) {
        throw new AppError('Game concept is required', 400);
      }

      if (concept.trim().length === 0) {
        throw new AppError('Game concept cannot be empty', 400);
      }

      logger.info('Game generation request received', { concept: concept.substring(0, 100) });

      const agent = getGameDesignerAgent();
      const response = await agent.generateGame({
        concept,
        gameType,
        targetAudience,
      });

      // Check if generation failed
      if (response.status === 'failed') {
        logger.error('Game generation failed', { gameId: response.id, error: response.error });
        return res.status(500).json({
          error: response.error || 'Game generation failed',
          gameId: response.id,
        });
      }

      res.status(200).json({
        message: 'Game generated successfully',
        game: response,
      });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/games/:id - Get game by ID
router.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const agent = getGameDesignerAgent();
    const game = agent.getGame(id);

    if (!game) {
      throw new AppError('Game not found', 404);
    }

    res.json(game);
  } catch (error) {
    next(error);
  }
});

// GET /api/games - Get all games
router.get('/', (req: Request, res: Response, next: NextFunction) => {
  try {
    const agent = getGameDesignerAgent();
    const games = agent.getAllGames();

    res.json({
      total: games.length,
      games,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/games/:id - Delete a game
router.delete('/:id', (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const agent = getGameDesignerAgent();
    const deleted = agent.deleteGame(id);

    if (!deleted) {
      throw new AppError('Game not found', 404);
    }

    res.json({
      message: 'Game deleted successfully',
      id,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
