import { useState, useEffect } from 'react'
import './Progress.css'

function Progress() {
  const [timerLogs, setTimerLogs] = useState([])
  const [stats, setStats] = useState({
    totalTasks: 0,
    totalTime: 0,
    averageTime: 0,
    currentStreak: 0
  })

  useEffect(() => {
    const savedLogs = localStorage.getItem('timerLogs')
    if (savedLogs) {
      const logs = JSON.parse(savedLogs)
      setTimerLogs(logs)
      calculateStats(logs)
    }
  }, [])

  const calculateStats = (logs) => {
    if (logs.length === 0) return

    const totalTasks = logs.length
    const totalTime = logs.reduce((sum, log) => sum + log.actualSeconds, 0)
    const averageTime = Math.round(totalTime / totalTasks / 60)

    // Calculate current streak (consecutive days with at least one timer)
    let streak = 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(checkDate.getDate() - i)

      const hasLog = logs.some(log => {
        const logDate = new Date(log.date)
        logDate.setHours(0, 0, 0, 0)
        return logDate.getTime() === checkDate.getTime()
      })

      if (hasLog) {
        streak++
      } else if (i > 0) {
        break
      }
    }

    setStats({
      totalTasks,
      totalTime: Math.round(totalTime / 60),
      averageTime,
      currentStreak: streak
    })
  }

  const getTaskStats = () => {
    const taskMap = {}
    timerLogs.forEach(log => {
      if (!taskMap[log.taskName]) {
        taskMap[log.taskName] = {
          count: 0,
          totalTime: 0,
          plannedTime: 0
        }
      }
      taskMap[log.taskName].count++
      taskMap[log.taskName].totalTime += log.actualSeconds
      taskMap[log.taskName].plannedTime += log.plannedMinutes * 60
    })

    return Object.entries(taskMap).map(([name, data]) => ({
      name,
      count: data.count,
      avgTime: Math.round(data.totalTime / data.count / 60),
      plannedAvg: Math.round(data.plannedTime / data.count / 60),
      totalTime: Math.round(data.totalTime / 60)
    })).sort((a, b) => b.count - a.count)
  }

  const getRecentLogs = () => {
    return timerLogs
      .slice()
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 10)
  }

  const taskStats = getTaskStats()
  const recentLogs = getRecentLogs()

  return (
    <div className="progress-page">
      <h1>Progress Tracker</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalTime}</div>
          <div className="stat-label">Total Minutes</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.averageTime}</div>
          <div className="stat-label">Avg Minutes</div>
        </div>
        <div className="stat-card streak-card">
          <div className="stat-value">🔥 {stats.currentStreak}</div>
          <div className="stat-label">Day Streak</div>
        </div>
      </div>

      {taskStats.length > 0 && (
        <div className="progress-section">
          <h2>Task Statistics</h2>
          <div className="task-stats-list">
            {taskStats.map((task, index) => {
              const diff = task.avgTime - task.plannedAvg
              return (
                <div key={index} className="task-stat-item">
                  <div className="task-stat-header">
                    <span className="task-stat-name">{task.name}</span>
                    <span className="task-stat-count">{task.count} times</span>
                  </div>
                  <div className="task-stat-details">
                    <span>Planned: {task.plannedAvg} min</span>
                    <span>Actual: {task.avgTime} min</span>
                    {diff !== 0 && (
                      <span className={diff > 0 ? 'stat-over' : 'stat-under'}>
                        {diff > 0 ? '+' : ''}{diff} min
                      </span>
                    )}
                  </div>
                  <div className="task-stat-total">
                    Total: {task.totalTime} minutes
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {recentLogs.length > 0 && (
        <div className="progress-section">
          <h2>Recent Activity</h2>
          <div className="recent-logs-list">
            {recentLogs.map((log, index) => {
              const date = new Date(log.date)
              const actualMinutes = Math.round(log.actualSeconds / 60)
              const diff = actualMinutes - log.plannedMinutes
              
              return (
                <div key={index} className="log-entry">
                  <div className="log-entry-header">
                    <span className="log-entry-task">{log.taskName}</span>
                    <span className="log-entry-date">
                      {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="log-entry-details">
                    <span>Planned: {log.plannedMinutes} min</span>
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

      {timerLogs.length === 0 && (
        <div className="empty-progress">
          <p>No progress data yet. Start using timers to track your progress!</p>
        </div>
      )}
    </div>
  )
}

export default Progress
