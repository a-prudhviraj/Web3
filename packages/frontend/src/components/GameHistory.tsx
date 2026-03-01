import { useState, useEffect } from 'react'
import axios from 'axios'
import './GameHistory.css'

interface GameHistoryProps {
  onGameSelect: (gameId: string) => void
}

interface GameItem {
  id: string
  status: string
  design: {
    title: string
    genre: string
    description: string
  } | null
  createdAt: string
}

const GameHistory: React.FC<GameHistoryProps> = ({ onGameSelect }) => {
  const [games, setGames] = useState<GameItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true)
        const response = await axios.get('/api/games')
        setGames(response.data.games || [])
        setError(null)
      } catch (err) {
        const message =
          axios.isAxiosError(err) && err.response?.data?.error
            ? err.response.data.error
            : 'Failed to load games'
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [])

  if (loading) {
    return (
      <div className="game-history">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading game history...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="game-history">
        <div className="error-message">{error}</div>
      </div>
    )
  }

  return (
    <div className="game-history">
      <h2>Game History</h2>

      {games.length === 0 ? (
        <div className="empty-state">
          <p>No games generated yet. Create your first game!</p>
        </div>
      ) : (
        <div className="games-grid">
          {games.map((game) => (
            <div key={game.id} className={`game-card ${game.status}`}>
              <div className="card-header">
                <h3>{game.design?.title || 'Untitled Game'}</h3>
                <span className={`status ${game.status}`}>{game.status}</span>
              </div>

              <p className="genre">{game.design?.genre || 'Unknown Genre'}</p>
              <p className="description">
                {game.design?.description
                  ? game.design.description.substring(0, 100) + '...'
                  : 'No description'}
              </p>

              <div className="card-footer">
                <small className="date">{new Date(game.createdAt).toLocaleDateString()}</small>
                <button
                  className="view-btn"
                  onClick={() => onGameSelect(game.id)}
                >
                  View Details →
                </button>
              </div>

              <small className="game-id">ID: {game.id}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default GameHistory
