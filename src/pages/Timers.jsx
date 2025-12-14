import { useState, useEffect } from 'react'
import Timer from '../components/Timer'
import './Timers.css'

function Timers() {
  const [activeTimer, setActiveTimer] = useState(null)
  const [taskName, setTaskName] = useState('')
  const [minutes, setMinutes] = useState(10)
  const [timerLogs, setTimerLogs] = useState([])

  // Load timer logs from localStorage on mount
  useEffect(() => {
    const savedLogs = localStorage.getItem('timerLogs')
    if (savedLogs) {
      setTimerLogs(JSON.parse(savedLogs))
    }
  }, [])

  // Save timer logs to localStorage whenever they change
  useEffect(() => {
    if (timerLogs.length > 0) {
      localStorage.setItem('timerLogs', JSON.stringify(timerLogs))
    }
  }, [timerLogs])

  const handleStartTimer = () => {
    if (taskName.trim() && minutes > 0) {
      setActiveTimer({
        taskName: taskName.trim(),
        minutes: parseInt(minutes)
      })
    }
  }

  const handleTimerComplete = (actualSeconds) => {
    if (activeTimer) {
      const log = {
        taskName: activeTimer.taskName,
        plannedMinutes: activeTimer.minutes,
        actualSeconds: actualSeconds || (activeTimer.minutes * 60),
        date: new Date().toISOString()
      }
      setTimerLogs(prev => [log, ...prev])
    }
    setActiveTimer(null)
  }

  const handleQuickTimer = (name, mins) => {
    setTaskName(name)
    setMinutes(mins)
    setActiveTimer({ taskName: name, minutes: mins })
  }

  const quickTimers = [
    { name: 'Shower', minutes: 10 },
    { name: 'Breakfast', minutes: 15 },
    { name: 'Exercise', minutes: 30 },
    { name: 'Meditation', minutes: 5 }
  ]

  return (
    <div className="timers-page">
      <h1>Task Timers</h1>
      
      {!activeTimer ? (
        <div className="timer-setup">
          <div className="setup-card">
            <h2>Create New Timer</h2>
            <div className="form-group">
              <label htmlFor="task-name">Task Name</label>
              <input
                id="task-name"
                type="text"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                placeholder="e.g., Shower, Breakfast"
                className="input-field"
              />
            </div>
            <div className="form-group">
              <label htmlFor="minutes">Duration (minutes)</label>
              <input
                id="minutes"
                type="number"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                min="1"
                max="120"
                className="input-field"
              />
            </div>
            <button 
              className="btn btn-primary btn-large"
              onClick={handleStartTimer}
              disabled={!taskName.trim() || minutes <= 0}
            >
              Start Timer
            </button>
          </div>

          <div className="quick-timers">
            <h3>Quick Start</h3>
            <div className="quick-timer-grid">
              {quickTimers.map((timer) => (
                <button
                  key={timer.name}
                  className="quick-timer-btn"
                  onClick={() => handleQuickTimer(timer.name, timer.minutes)}
                >
                  <span className="quick-timer-name">{timer.name}</span>
                  <span className="quick-timer-duration">{timer.minutes} min</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="active-timer-section">
          <Timer
            taskName={activeTimer.taskName}
            initialMinutes={activeTimer.minutes}
            onComplete={handleTimerComplete}
          />
          <button
            className="btn btn-secondary"
            onClick={() => setActiveTimer(null)}
            style={{ marginTop: '1rem' }}
          >
            Cancel Timer
          </button>
        </div>
      )}

      {timerLogs.length > 0 && (
        <div className="timer-history">
          <h2>Recent Timer Logs</h2>
          <div className="logs-list">
            {timerLogs.slice(0, 5).map((log, index) => {
              const actualMinutes = Math.round(log.actualSeconds / 60)
              const plannedMinutes = log.plannedMinutes
              const diff = actualMinutes - plannedMinutes
              const date = new Date(log.date)
              
              return (
                <div key={index} className="log-item">
                  <div className="log-header">
                    <span className="log-task">{log.taskName}</span>
                    <span className="log-date">
                      {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="log-details">
                    <span>Planned: {plannedMinutes} min</span>
                    <span>Actual: {actualMinutes} min</span>
                    {diff !== 0 && (
                      <span className={diff > 0 ? 'log-over' : 'log-under'}>
                        {diff > 0 ? '+' : ''}{diff} min
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default Timers
