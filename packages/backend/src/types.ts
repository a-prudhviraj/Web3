// Game Design Types
export interface GameMechanic {
  name: string;
  description: string;
  reward?: number;
}

export interface GameDesign {
  title: string;
  description: string;
  genre: string;
  mechanics: GameMechanic[];
  difficulty: 'easy' | 'medium' | 'hard';
  playerCount: 'single' | 'multiplayer';
  estimatedPlayTime: number; // in minutes
  story?: string;
  rewards?: {
    victory?: number;
    participation?: number;
  };
}

// AI Generation Request/Response
export interface GameGenerationRequest {
  concept: string;
  gameType?: string;
  targetAudience?: string;
}

export interface GameGenerationResponse {
  id: string;
  status: 'generating' | 'completed' | 'failed';
  design: GameDesign | null;
  contractCode?: string;
  contractAddress?: string;
  createdAt: Date;
  completedAt?: Date;
  error?: string;
}

// Blockchain Types
export interface DeploymentConfig {
  network: 'localhost' | 'sepolia';
  gasLimit?: number;
  gasPrice?: string;
}

export interface ContractDeployment {
  address: string;
  transactionHash: string;
  blockNumber: number;
  deployedAt: Date;
}

// Game Metadata
export interface GameMetadata {
  id: string;
  title: string;
  design: GameDesign;
  contractAddress?: string;
  nftTokenId?: string;
  creator: string;
  version: string;
  createdAt: Date;
}
