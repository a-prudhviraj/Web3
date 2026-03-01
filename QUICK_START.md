# Quick Start Guide - Web3 AI Game Engine

Get the Web3 AI Game Engine running in 5 minutes!

## Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- Open Router API Key (free at https://openrouter.ai)

## Step 1: Setup Environment

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your settings
nano .env
# OR
vim .env
```

**Required values in .env:**
```
OPEN_ROUTER_API_KEY=sk-xxxxx (get from https://openrouter.ai)
NODE_ENV=development
```

## Step 2: Install Dependencies

```bash
npm install
```

This installs dependencies for all three packages (contracts, backend, frontend).

## Step 3: Verify Smart Contracts Compile

```bash
npm run contracts:compile
```

✅ You should see: "Compiled X Solidity files successfully"

## Step 4: Run in Development Mode

**Option A: Run everything locally**

Terminal 1 - Backend:
```bash
npm run backend:dev
```
Runs on http://localhost:3000

Terminal 2 - Frontend:
```bash
npm run frontend:dev
```
Runs on http://localhost:5173

**Option B: Run Hardhat local network (for contract testing)**

Terminal 1:
```bash
cd packages/contracts
npm run node
```

Terminal 2:
```bash
cd packages/contracts
npm run deploy
```

## Step 5: Test the Application

### Backend Health Check
```bash
curl http://localhost:3000/api/health
```

### Generate a Game
```bash
curl -X POST http://localhost:3000/api/games/generate \
  -H "Content-Type: application/json" \
  -d '{
    "concept": "A puzzle game where players solve blocks for crypto rewards",
    "gameType": "puzzle",
    "targetAudience": "Adults"
  }'
```

The response will include a `game.id` like `game_1704110400000`.

### Check Game Status
```bash
curl http://localhost:3000/api/games/game_1704110400000
```

This will show the generation status. Wait 30-60 seconds for AI to generate the game design, contract, and assets.

## Step 6: Access the Frontend

Open your browser to:
```
http://localhost:5173
```

You should see the Web3 AI Game Engine interface with:
- 🎮 Game Form - Input your game concept
- 📋 Game History - View previously generated games
- 📊 Game Details - See AI-generated game designs and contracts

## Troubleshooting

### "Open Router API Error" when generating
**Issue**: OPEN_ROUTER_API_KEY not set or invalid
**Solution**:
1. Get a free API key from https://openrouter.ai
2. Update .env with your key
3. Restart backend with `npm run backend:dev`

### "Port already in use"
**Issue**: Backend (3000) or frontend (5173) port already in use
**Solution**: Kill the process using that port or edit port in .env/vite.config.ts

### "Module not found" errors
**Issue**: Dependencies not installed
**Solution**: Run `npm install` in the root directory

### Smart contracts fail to compile
**Issue**: Missing Solidity compiler
**Solution**: Run `npm run contracts:compile` which downloads the compiler

## Next Steps

1. **Generate Your First Game**: Use the form to describe a game
2. **View Generated Contract**: See AI-generated Solidity code
3. **Deploy Contracts**: Use hardhat to deploy to localhost network
4. **View Game History**: Check all generated games

## Key Files

| File | Purpose |
|------|---------|
| `.env` | Environment configuration (create from .env.example) |
| `packages/backend/src/server.ts` | Backend entry point |
| `packages/frontend/src/App.tsx` | Frontend entry point |
| `packages/contracts/contracts/*.sol` | Smart contracts |
| `packages/backend/src/agent/openRouterClient.ts` | Open Router API integration |

## Documentation

- [Full README](./README.md) - Complete project documentation
- [GitHub Copilot Usage](./COPILOT_USAGE.md) - How AI assisted development
- [Architecture Overview](./README.md#-development-workflow) - System design

## Support

- Check logs: `tail -f logs/*.log` if log files created
- Review error messages in browser console (F12)
- Check backend console output

## Next Advanced Steps

- Deploy contracts to Sepolia testnet
- Add wallet connection (MetaMask)
- Mint generated games as NFTs
- Implement game deployment automation
- Add persistence layer (database)

Happy game creation! 🎮✨
