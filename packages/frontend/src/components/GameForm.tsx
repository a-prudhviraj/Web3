import { useState } from 'react'
import axios from 'axios'
import './GameForm.css'

interface GameFormProps {
  onGameCreated: (gameId: string) => void
}

const GameForm: React.FC<GameFormProps> = ({ onGameCreated }) => {
  const [concept, setConcept] = useState('')
  const [gameType, setGameType] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!concept.trim()) {
      setError('Please describe your game concept')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post('/api/games/generate', {
        concept: concept.trim(),
        gameType: gameType || undefined,
        targetAudience: targetAudience || undefined,
      })

      const gameId = response.data.game.id
      setSuccess(`Game generation started! ID: ${gameId}`)
      setConcept('')
      setGameType('')
      setTargetAudience('')

      // Notify parent
      onGameCreated(gameId)
    } catch (err) {
      const message =
        axios.isAxiosError(err) && err.response?.data?.error
          ? err.response.data.error
          : 'Failed to generate game'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="game-form" onSubmit={handleSubmit}>
      <h2>Create Your Game</h2>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="form-group">
        <label htmlFor="concept">Game Concept *</label>
        <textarea
          id="concept"
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          placeholder="Example: A physics-based puzzle game where you solve block puzzles for crypto rewards..."
          rows={4}
          disabled={loading}
        />
        <p className="help-text">
          Describe your game idea in detail. Include mechanics, theme, and gameplay style.
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="gameType">Game Type (Optional)</label>
        <select
          id="gameType"
          value={gameType}
          onChange={(e) => setGameType(e.target.value)}
          disabled={loading}
        >
          <option value="">Select a type...</option>
          <option value="puzzle">Puzzle</option>
          <option value="action">Action</option>
          <option value="strategy">Strategy</option>
          <option value="adventure">Adventure</option>
          <option value="arcade">Arcade</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="audience">Target Audience (Optional)</label>
        <input
          id="audience"
          type="text"
          value={targetAudience}
          onChange={(e) => setTargetAudience(e.target.value)}
          placeholder="e.g., Kids, Teens, Adults"
          disabled={loading}
        />
      </div>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? (
          <>
            <span className="spinner"></span> Generating Game...
          </>
        ) : (
          '✨ Generate Game'
        )}
      </button>

      <div className="info-box">
        <h3>🎮 How it works:</h3>
        <ol>
          <li>Describe your game concept</li>
          <li>AI generates complete game design</li>
          <li>Smart contract is created automatically</li>
          <li>Game UI is generated and ready to play</li>
          <li>Deploy to blockchain and earn rewards!</li>
        </ol>
      </div>
    </form>
  )
}

export default GameForm
