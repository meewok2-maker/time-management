import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Home.css'

function Home() {
  const [todayTasks, setTodayTasks] = useState([])
  const [recentLogs, setRecentLogs] = useState([])

  useEffect(() => {
    // Load today's tasks from localStorage
    const savedTasks = localStorage.getItem('morningRoutine')
    if (savedTasks) {
      setTodayTasks(JSON.parse(savedTasks))
    }

    // Load recent timer logs
    const savedLogs = localStorage.getItem('timerLogs')
    if (savedLogs) {
      const logs = JSON.parse(savedLogs)
      const today = new Date().toDateString()
      const todayLogs = logs.filter(log => {
        const logDate = new Date(log.date).toDateString()
        return logDate === today
      })
      setRecentLogs(todayLogs.slice(0, 3))
    }
  }, [])

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <div className="home">
      <h1>{getGreeting()}! 👋</h1>
      <p className="subtitle">Your daily companion for better time management</p>
      
      <div className="home-content">
        <div className="quick-actions">
          <Link to="/timers" className="action-card">
            <h2>⏱️ Start Timer</h2>
            <p>Set a timer for your tasks</p>
          </Link>
          
          <Link to="/settings" className="action-card">
            <h2>📋 Morning Routine</h2>
            <p>Set up your daily tasks</p>
          </Link>
          
          <Link to="/progress" className="action-card">
            <h2>📊 View Progress</h2>
            <p>See your streaks and improvements</p>
          </Link>
        </div>

        {todayTasks.length > 0 && (
          <div className="today-section">
            <h2>Today's Morning Routine</h2>
            <div className="tasks-list">
              {todayTasks.map((task, index) => (
                <div key={index} className="task-item">
                  <span className="task-checkbox">☐</span>
                  <span className="task-name">{task.name}</span>
                  {task.duration && (
                    <span className="task-duration">{task.duration} min</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {recentLogs.length > 0 && (
          <div className="recent-activity">
            <h2>Today's Activity</h2>
            <div className="activity-list">
              {recentLogs.map((log, index) => {
                const actualMinutes = Math.round(log.actualSeconds / 60)
                return (
                  <div key={index} className="activity-item">
                    <span className="activity-task">{log.taskName}</span>
                    <span className="activity-time">{actualMinutes} min</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {todayTasks.length === 0 && recentLogs.length === 0 && (
          <div className="welcome-message">
            <p>Get started by setting up your morning routine or starting a timer!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
