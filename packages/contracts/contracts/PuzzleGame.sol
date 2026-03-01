// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title PuzzleGame
 * @dev Example puzzle game contract
 */
contract PuzzleGame {
    struct Puzzle {
        uint256 id;
        string title;
        uint256 difficulty;
        uint256 maxPlayers;
        uint256 reward;
        bool active;
    }

    Puzzle[] public puzzles;
    mapping(uint256 => mapping(address => bool)) public playerScores;

    event PuzzleCreated(uint256 indexed puzzleId, string title, uint256 reward);
    event PuzzleSolved(uint256 indexed puzzleId, address indexed solver);

    function createPuzzle(
        string memory title,
        uint256 difficulty,
        uint256 maxPlayers,
        uint256 reward
    ) external returns (uint256) {
        uint256 puzzleId = puzzles.length;

        puzzles.push(
            Puzzle({
                id: puzzleId,
                title: title,
                difficulty: difficulty,
                maxPlayers: maxPlayers,
                reward: reward,
                active: true
            })
        );

        emit PuzzleCreated(puzzleId, title, reward);
        return puzzleId;
    }

    function solvePuzzle(uint256 puzzleId) external {
        require(puzzleId < puzzles.length, "Puzzle does not exist");
        require(puzzles[puzzleId].active, "Puzzle is not active");
        require(!playerScores[puzzleId][msg.sender], "Already solved");

        playerScores[puzzleId][msg.sender] = true;
        emit PuzzleSolved(puzzleId, msg.sender);
    }

    function getPuzzleCount() external view returns (uint256) {
        return puzzles.length;
    }

    function isPuzzleSolved(uint256 puzzleId, address player) external view returns (bool) {
        return playerScores[puzzleId][player];
    }
}
