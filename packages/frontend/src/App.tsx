import { useState } from 'react'
import GameForm from './components/GameForm'
import GameViewer from './components/GameViewer'
import GameHistory from './components/GameHistory'
import './App.css'

type Page = 'generate' | 'history'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('generate')
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null)

  const handleGameCreated = (gameId: string) => {
    setSelectedGameId(gameId)
  }

  const handleViewHistory = () => {
    setCurrentPage('history')
  }

  const handleGameSelect = (gameId: string) => {
    setSelectedGameId(gameId)
    setCurrentPage('generate')
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>🎮 Web3 AI Game Engine</h1>
          <p>Generate blockchain games with AI in minutes</p>
          <nav className="nav">
            <button
              className={`nav-btn ${currentPage === 'generate' ? 'active' : ''}`}
              onClick={() => setCurrentPage('generate')}
            >
              Generate New Game
            </button>
            <button
              className={`nav-btn ${currentPage === 'history' ? 'active' : ''}`}
              onClick={handleViewHistory}
            >
              Game History
            </button>
          </nav>
        </div>
      </header>

      <main className="main">
        {currentPage === 'generate' && (
          <div className="generate-section">
            <div className="form-container">
              <GameForm onGameCreated={handleGameCreated} />
            </div>
            {selectedGameId && (
              <div className="viewer-container">
                <GameViewer gameId={selectedGameId} />
              </div>
            )}
          </div>
        )}

        {currentPage === 'history' && <GameHistory onGameSelect={handleGameSelect} />}
      </main>

      <footer className="footer">
        <p>Web3 AI Game Engine © 2026 | Powered by Open Router API & Blockchain</p>
      </footer>
    </div>
  )
}

export default App
