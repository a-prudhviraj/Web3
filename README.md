# 🎮 Web3 AI Game Engine

**Autonomous blockchain game generator powered by Open Router API and Solidity smart contracts.**

Generate complete, playable blockchain games from natural language descriptions in minutes. Powered by advanced AI agents that create game designs, smart contracts, and interactive UIs automatically.

## 🌟 Features

- **🤖 AI-Powered Game Design**: Describe your game concept, and AI generates complete game designs using Open Router API
- **⛓️ Smart Contract Generation**: Automatically generates Solidity contracts for game logic and rewards
- **🎨 Asset & UI Generation**: Creates visual descriptions, color palettes, and interactive game interfaces
- **🚀 Blockchain Deploy**: Deploy games to Sepolia testnet with one click
- **💰 Token Rewards**: ERC20 token system for player rewards and achievements
- **📊 Game History**: Track all generated games with full metadata
- **💻 Full-Stack Web3**: Node.js backend + React frontend + Hardhat smart contracts

## 🏗️ Project Structure

```
web3-ai-game-engine/
├── packages/
│   ├── contracts/           # Smart Contracts (Solidity + Hardhat)
│   │   ├── contracts/
│   │   │   ├── GameFactory.sol
│   │   │   ├── PuzzleGame.sol
│   │   │   └── PlayerToken.sol
│   │   ├── test/
│   │   └── scripts/
│   │
│   ├── backend/             # Node.js + TypeScript Backend
│   │   ├── src/
│   │   │   ├── agent/       # Open Router API & Game Designer
│   │   │   ├── blockchain/  # Contract interactions
│   │   │   ├── routes/      # API endpoints
│   │   │   └── utils/       # Logger, error handling
│   │   └── package.json
│   │
│   └── frontend/            # React + TypeScript Frontend
│       ├── src/
│       │   ├── components/  # GameForm, GameViewer, GameHistory
│       │   ├── pages/
│       │   └── hooks/
│       └── package.json
│
├── .env.example             # Environment variables template
├── .gitignore
├── package.json             # Monorepo root
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** or **yarn**
- **Open Router API Key** (get free at https://openrouter.ai)
- **MetaMask** (for blockchain interaction)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Web3

# Install dependencies for all packages
npm install

# Create .env file with your configuration
cp .env.example .env
# Edit .env and add your API keys:
# OPEN_ROUTER_API_KEY=sk-xxxxx
# SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/xxxxx
# PRIVATE_KEY_TESTNET=0xxxxxprotected
```

### Running Locally

**Terminal 1: Start Hardhat Local Network**
```bash
cd packages/contracts
npm run node
```

**Terminal 2: Deploy Smart Contracts**
```bash
cd packages/contracts
npm run deploy
```

**Terminal 3: Start Backend Server**
```bash
cd packages/backend
npm run dev
```
Backend runs on `http://localhost:3000`

**Terminal 4: Start Frontend**
```bash
cd packages/frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

## 📖 How It Works

### 1. Game Concept Input
User describes their game:
```
"A physics-based puzzle game where players solve block puzzles for crypto rewards"
```

### 2. AI Design Generation
Open Router API (Claude/Llama) generates:
- Complete game mechanics
- Difficulty levels and player count
- Reward structure
- Visual description and color palette

### 3. Smart Contract Generation
AI creates Solidity contracts:
- `GameFactory.sol` - Game creation & management
- `PuzzleGame.sol` - Game logic
- `PlayerToken.sol` - ERC20 reward token

### 4. UI Generation
AI generates game assets:
- ASCII art descriptions
- UI layout specifications
- Color schemes and visual styles

### 5. Deployment
Contracts deploy to Sepolia testnet, returning addresses for on-chain game management.

### 6. Play & Earn
Players interact with games and claim rewards via the blockchain.

## 🔌 API Endpoints

### Game Generation
```bash
POST /api/games/generate
Content-Type: application/json

{
  "concept": "A puzzle game where...",
  "gameType": "puzzle",
  "targetAudience": "Adults"
}

Response:
{
  "message": "Game generation started",
  "game": {
    "id": "game_1704110400000",
    "status": "generating",
    "design": null,
    "createdAt": "2024-01-02T10:00:00Z"
  }
}
```

### Get Game Details
```bash
GET /api/games/:gameId

Response:
{
  "id": "game_1704110400000",
  "status": "completed",
  "design": {
    "title": "Block Puzzle Master",
    "description": "...",
    "mechanics": [...],
    "assets": {...},
  },
  "contractCode": "pragma solidity...",
  "contractAddress": "0x123456...",
  "completedAt": "2024-01-02T10:02:35Z"
}
```

### Get All Games
```bash
GET /api/games

Response:
{
  "total": 5,
  "games": [...]
}
```

## 🧪 Testing Smart Contracts

```bash
cd packages/contracts

# Run tests
npm run test

# Compile contracts
npm run compile

# Estimate gas
npm run test -- --gas-reporter
```

## 📝 Environment Variables

```env
# Open Router API
OPEN_ROUTER_API_KEY=your-api-key-here
OPEN_ROUTER_BASE_URL=https://openrouter.ai/api/v1

# Blockchain
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/your-key
PRIVATE_KEY_TESTNET=0x... (without 0x prefix on Hardhat)
CHAIN_ID=11155111

# Frontend
FRONTEND_BACKEND_URL=http://localhost:3000

# Server
NODE_ENV=development
PORT=3000
LOG_LEVEL=debug
```

## 🔐 Security Considerations

✅ **What We Do Right:**
- API keys stored in `.env` (not committed)
- `.gitignore` prevents credential leaks
- No hardcoded secrets in source
- Environment variables for all sensitive data

⚠️ **Never:**
- Commit `.env` files
- Share private keys publicly
- Use main accounts for testing
- Deploy unaudited contracts to mainnet

## 🎓 GitHub Copilot Integration

This project demonstrates AI-assisted development using GitHub Copilot:

1. **Code Generation**: Copilot generates React components, TypeScript interfaces, and Solidity contracts
2. **Smart Contract Assistance**: Copilot Chat provides Solidity patterns and security best practices
3. **API Integration**: Copilot helps with Open Router API integration patterns
4. **Error Debugging**: Uses Copilot to identify and fix runtime errors
5. **Testing Strategies**: Generates unit tests and test cases for contracts

See `COPILOT_USAGE.md` for detailed documentation of Copilot's role in development.

## 📊 Evaluation Mapping

| Criterion | Implementation |
|-----------|-----------------|
| **Accuracy (20%)** | Open Router generates verified Solidity code; smart contracts compiled and tested |
| **Reasoning (20%)** | AI decomposes game concept → design → contract → UI via multi-step agent flow |
| **Creativity (15%)** | Fully autonomous game generation from natural language is novel and innovative |
| **UX (15%)** | Clean form interface, real-time feedback, playable games, blockchain integration |
| **Reliability (20%)** | Error handling, input validation, contract safety, safe testnet deployments |
| **Community (10%)** | Well-documented, reproducible setup, helpful README, open contribution friendly |

## 🔄 Development Workflow

```
User Input
    ↓
Open Router API (Game Design)
    ↓
AI Contract Generator
    ↓
Hardhat Compilation & Deployment
    ↓
React Frontend Rendering
    ↓
Player Interaction & Blockchain Rewards
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + TypeScript + Vite |
| **Backend** | Node.js + Express + TypeScript |
| **AI/Agents** | Open Router API (Claude/Llama) |
| **Contracts** | Solidity 0.8.20 + Hardhat + ethers.js |
| **Blockchain** | Ethereum Sepolia Testnet |
| **Styling** | CSS-in-JS + CSS Modules |

## 📚 Resources

- [Open Router API Documentation](https://openrouter.ai/docs)
- [Hardhat Documentation](https://hardhat.org)
- [Solidity Documentation](https://docs.soliditylang.org)
- [React Documentation](https://react.dev)
- [ethers.js Documentation](https://docs.ethers.org)

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes with clear messages
4. Push and create a pull request

## 📄 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

Built for Microsoft Agents League Challenge - Track 1: Creative Apps
Powered by Open Router API and Ethereum blockchain technology

---

**🚀 Start building games with AI today!**

Questions? Open an issue or contact the team.
