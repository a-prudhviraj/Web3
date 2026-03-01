import hre from "hardhat";

async function main() {
  console.log("🚀 Deploying Web3 AI Game Engine contracts...");

  // Get signer
  const [deployer] = await hre.ethers.getSigners();
  console.log(`📍 Deploying from: ${deployer.address}`);

  // Deploy PlayerToken
  console.log("\n1. Deploying PlayerToken...");
  const PlayerToken = await hre.ethers.getContractFactory("PlayerToken");
  const playerToken = await PlayerToken.deploy();
  await playerToken.waitForDeployment();
  const tokenAddress = await playerToken.getAddress();
  console.log(`✅ PlayerToken deployed to: ${tokenAddress}`);

  // Deploy GameFactory
  console.log("\n2. Deploying GameFactory...");
  const GameFactory = await hre.ethers.getContractFactory("GameFactory");
  const gameFactory = await GameFactory.deploy(tokenAddress);
  await gameFactory.waitForDeployment();
  const factoryAddress = await gameFactory.getAddress();
  console.log(`✅ GameFactory deployed to: ${factoryAddress}`);

  // Deploy PuzzleGame
  console.log("\n3. Deploying PuzzleGame...");
  const PuzzleGame = await hre.ethers.getContractFactory("PuzzleGame");
  const puzzleGame = await PuzzleGame.deploy();
  await puzzleGame.waitForDeployment();
  const puzzleAddress = await puzzleGame.getAddress();
  console.log(`✅ PuzzleGame deployed to: ${puzzleAddress}`);

  // Display summary
  console.log("\n" + "=".repeat(50));
  console.log("📋 Deployment Summary");
  console.log("=".repeat(50));
  console.log(`PlayerToken:  ${tokenAddress}`);
  console.log(`GameFactory:  ${factoryAddress}`);
  console.log(`PuzzleGame:   ${puzzleAddress}`);
  console.log("=".repeat(50));

  // Save deployment info
  const deployments = {
    network: hre.network.name,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      PlayerToken: tokenAddress,
      GameFactory: factoryAddress,
      PuzzleGame: puzzleAddress,
    },
  };

  console.log("\n✨ Deployment complete!");
  console.log("Contract addresses saved for future reference");

  return deployments;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

export {};
