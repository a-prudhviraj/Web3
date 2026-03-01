import { useState, useEffect } from 'react'
import axios from 'axios'
import './GameViewer.css'

interface GameViewerProps {
  gameId: string
}

interface GameData {
  id: string
  status: 'generating' | 'completed' | 'failed'
  design: {
    title: string
    description: string
    genre: string
    mechanics: Array<{ name: string; description: string }>
    difficulty: string
    playerCount: string
    estimatedPlayTime: number
    rewards?: { victory: number; participation: number }
    assets?: {
      colorPalette: string[]
      visualStyle: string
      assetDescriptions: Record<string, string>
      uiLayout: string
    }
  } | null
  contractCode?: string
  contractAddress?: string
  error?: string
  createdAt: string
  completedAt?: string
}

const GameViewer: React.FC<GameViewerProps> = ({ gameId }) => {
  const [game, setGame] = useState<GameData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    const fetchGame = async () => {
      try {
        setLoading(true)
        const response = await axios.get(`/api/games/${gameId}`)
        setGame(response.data)
        setError(null)

        // Auto-refresh if still generating
        if (response.data.status === 'generating') {
          setTimeout(() => {
            setRefreshCount((c) => c + 1)
          }, 3000)
        }
      } catch (err) {
        const message =
          axios.isAxiosError(err) && err.response?.data?.error
            ? err.response.data.error
            : 'Failed to load game'
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    fetchGame()
  }, [gameId, refreshCount])

  if (loading) {
    return (
      <div className="game-viewer">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading game data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="game-viewer">
        <div className="error-state">
          <h3>Error</h3>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  if (!game) {
    return (
      <div className="game-viewer">
        <div className="empty-state">
          <p>No game data available</p>
        </div>
      </div>
    )
  }

  const design = game.design

  return (
    <div className="game-viewer">
      <div className={`status-badge ${game.status}`}>{game.status.toUpperCase()}</div>

      {game.status === 'generating' && (
        <div className="generating-message">
          <div className="spinner"></div>
          <p>AI is generating your game... This may take 30-60 seconds</p>
        </div>
      )}

      {game.status === 'failed' && (
        <div className="error-message">
          <p>❌ {game.error || 'Game generation failed'}</p>
        </div>
      )}

      {design && game.status === 'completed' && (
        <>
          <div className="game-header">
            <h2>{design.title}</h2>
            <p className="subtitle">{design.genre}</p>
          </div>

          <p className="description">{design.description}</p>

          <div className="game-details-grid">
            <div className="detail-card">
              <label>Difficulty</label>
              <span className={`difficulty ${design.difficulty}`}>{design.difficulty.toUpperCase()}</span>
            </div>
            <div className="detail-card">
              <label>Players</label>
              <span>{design.playerCount}</span>
            </div>
            <div className="detail-card">
              <label>Play Time</label>
              <span>{design.estimatedPlayTime} minutes</span>
            </div>
            {design.rewards && (
              <>
                <div className="detail-card">
                  <label>Victory Reward</label>
                  <span className="reward">{design.rewards.victory} tokens</span>
                </div>
                <div className="detail-card">
                  <label>Participation Reward</label>
                  <span className="reward">{design.rewards.participation} tokens</span>
                </div>
              </>
            )}
          </div>

          {design.mechanics && design.mechanics.length > 0 && (
            <div className="mechanics-section">
              <h3>Game Mechanics</h3>
              <ul className="mechanics-list">
                {design.mechanics.map((mech, idx) => (
                  <li key={idx}>
                    <strong>{mech.name}:</strong> {mech.description}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {design.assets && (
            <div className="assets-section">
              <h3>Visual Design</h3>
              <div className="assets-grid">
                <div className="asset-item">
                  <label>Color Palette</label>
                  <div className="color-palette">
                    {design.assets.colorPalette?.map((color, idx) => (
                      <div
                        key={idx}
                        className="color-box"
                        style={{ backgroundColor: color }}
                        title={color}
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="asset-item">
                  <label>Visual Style</label>
                  <p>{design.assets.visualStyle}</p>
                </div>
              </div>
            </div>
          )}

          {game.contractCode && (
            <div className="contract-section">
              <h3>Generated Smart Contract</h3>
              <details>
                <summary>View Solidity Code</summary>
                <pre className="code-block">{game.contractCode.substring(0, 500)}...</pre>
              </details>
            </div>
          )}

          <div className="action-buttons">
            <button className="btn btn-primary">🚀 Deploy to Blockchain</button>
            <button className="btn btn-secondary">🎮 Play Game</button>
            <button className="btn btn-secondary">📋 View Full Contract</button>
          </div>
        </>
      )}

      <div className="game-meta">
        <small>Game ID: {game.id}</small>
        <small>Created: {new Date(game.createdAt).toLocaleString()}</small>
      </div>
    </div>
  )
}

export default GameViewer
