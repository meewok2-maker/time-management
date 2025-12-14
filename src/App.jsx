import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Timers from './pages/Timers'
import Settings from './pages/Settings'
import Progress from './pages/Progress'
import Navigation from './components/Navigation'
import CornerDecorations from './components/CornerDecorations'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <CornerDecorations />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/timers" element={<Timers />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/progress" element={<Progress />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

