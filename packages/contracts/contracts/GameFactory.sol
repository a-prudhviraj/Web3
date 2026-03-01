// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./PlayerToken.sol";

/**
 * @title GameFactory
 * @dev Factory for creating and managing games
 */
contract GameFactory {
    PlayerToken public rewardToken;

    struct Game {
        uint256 id;
        string title;
        address creator;
        uint256 createdAt;
        uint256 victoryReward;
        uint256 participationReward;
        bool active;
    }

    Game[] public games;
    mapping(uint256 => address[]) public gamePlayers;
    mapping(uint256 => mapping(address => bool)) public playerScores;

    event GameCreated(
        uint256 indexed gameId,
        string title,
        address indexed creator,
        uint256 victoryReward,
        uint256 participationReward
    );

    event PlayerJoined(uint256 indexed gameId, address indexed player);
    event RewardClaimed(
        uint256 indexed gameId,
        address indexed player,
        uint256 amount
    );

    constructor(address tokenAddress) {
        rewardToken = PlayerToken(tokenAddress);
    }

    function createGame(
        string memory title,
        uint256 victoryReward,
        uint256 participationReward
    ) external returns (uint256) {
        uint256 gameId = games.length;

        games.push(
            Game({
                id: gameId,
                title: title,
                creator: msg.sender,
                createdAt: block.timestamp,
                victoryReward: victoryReward,
                participationReward: participationReward,
                active: true
            })
        );

        emit GameCreated(gameId, title, msg.sender, victoryReward, participationReward);
        return gameId;
    }

    function joinGame(uint256 gameId) external {
        require(gameId < games.length, "Game does not exist");
        require(games[gameId].active, "Game is not active");

        gamePlayers[gameId].push(msg.sender);
        emit PlayerJoined(gameId, msg.sender);
    }

    function claimReward(uint256 gameId, bool won) external {
        require(gameId < games.length, "Game does not exist");
        require(!playerScores[gameId][msg.sender], "Already claimed reward");

        Game storage game = games[gameId];
        uint256 rewardAmount = won ? game.victoryReward : game.participationReward;

        playerScores[gameId][msg.sender] = true;
        rewardToken.mint(msg.sender, rewardAmount);

        emit RewardClaimed(gameId, msg.sender, rewardAmount);
    }

    function getGameCount() external view returns (uint256) {
        return games.length;
    }

    function getGame(uint256 gameId)
        external
        view
        returns (
            string memory title,
            address creator,
            uint256 victoryReward,
            uint256 participationReward,
            bool active
        )
    {
        require(gameId < games.length, "Game does not exist");
        Game storage game = games[gameId];
        return (game.title, game.creator, game.victoryReward, game.participationReward, game.active);
    }

    function getGamePlayers(uint256 gameId) external view returns (address[] memory) {
        return gamePlayers[gameId];
    }

    function disableGame(uint256 gameId) external {
        require(gameId < games.length, "Game does not exist");
        require(msg.sender == games[gameId].creator || msg.sender == address(this), "Not authorized");
        games[gameId].active = false;
    }
}
