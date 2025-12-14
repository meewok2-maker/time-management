import { useState, useEffect, useRef } from 'react'
import './Timer.css'

function Timer({ taskName = 'Task', initialMinutes = 10, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60) // in seconds
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [startTime, setStartTime] = useState(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false)
            if (onComplete) onComplete()
            playNotificationSound()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, timeLeft, onComplete])

  const playNotificationSound = () => {
    // Play custom alarm sound
    const audio = new Audio('/alarm.mp3')
    audio.play().catch((error) => {
      console.warn('Audio playback failed:', error)
      // Fallback beep if file missing or interaction needed? 
      // For now just warn as requested by plan.
    })

    // Also try browser notification if permission granted
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Timer Complete!', {
        body: `${taskName} timer has finished.`,
        icon: '⏰'
      })
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleStart = () => {
    if (!isPaused) {
      setStartTime(Date.now())
    }
    setIsRunning(true)
    setIsPaused(false)
  }

  const handlePause = () => {
    setIsRunning(false)
    setIsPaused(true)
  }

  const handleReset = () => {
    setIsRunning(false)
    setIsPaused(false)
    setTimeLeft(initialMinutes * 60)
    setStartTime(null)
  }

  const handleStop = () => {
    const actualTime = startTime ? Math.round((Date.now() - startTime) / 1000) : 0
    handleReset()
    if (onComplete && actualTime > 0) {
      onComplete(actualTime)
    }
  }

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  const progress = ((initialMinutes * 60 - timeLeft) / (initialMinutes * 60)) * 100

  return (
    <div className="timer-container">
      <h2 className="timer-task-name">{taskName}</h2>
      <div className="timer-display">
        <div className="timer-circle">
          <svg className="timer-svg" viewBox="0 0 200 200">
            <circle
              className="timer-circle-bg"
              cx="100"
              cy="100"
              r="90"
            />
            <circle
              className="timer-circle-progress"
              cx="100"
              cy="100"
              r="90"
              strokeDasharray={`${2 * Math.PI * 90}`}
              strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
            />
          </svg>
          <div className="timer-time">{formatTime(timeLeft)}</div>
        </div>
      </div>
      <div className="timer-controls">
        {!isRunning && !isPaused && (
          <button className="btn btn-primary" onClick={handleStart}>
            Start
          </button>
        )}
        {isRunning && (
          <>
            <button className="btn btn-secondary" onClick={handlePause}>
              Pause
            </button>
            <button className="btn btn-danger" onClick={handleStop}>
              Stop
            </button>
          </>
        )}
        {isPaused && (
          <>
            <button className="btn btn-primary" onClick={handleStart}>
              Resume
            </button>
            <button className="btn btn-danger" onClick={handleReset}>
              Reset
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Timer

