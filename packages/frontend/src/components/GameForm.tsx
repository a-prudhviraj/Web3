import { useState } from 'react'
import axios from 'axios'
import './GameForm.css'

interface GameFormProps {
  onGameCreated: (gameId: string) => void
}

const GameForm: React.FC<GameFormProps> = ({ onGameCreated }) => {
  const [concept, setConcept] = useState('')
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
      })

      const gameId = response.data.game.id
      setSuccess(`Game generation started! ID: ${gameId}`)
      setConcept('')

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
        <label htmlFor="concept">Game Concept</label>
        <textarea
          id="concept"
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          placeholder="Describe your game idea...&#10;Example: A puzzle game where players match colored blocks to earn blockchain tokens"
          rows={5}
          disabled={loading}
        />
        <p className="help-text">
          Type your game concept. Be creative! What kind of game would you like to create?
        </p>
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
          <li>Type your game concept</li>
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
