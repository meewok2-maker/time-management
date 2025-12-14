import { useState, useEffect } from 'react'
import './Settings.css'

function Settings() {
  const [wakeUpTime, setWakeUpTime] = useState('07:00')
  const [routineTasks, setRoutineTasks] = useState([])
  const [newTaskName, setNewTaskName] = useState('')
  const [newTaskDuration, setNewTaskDuration] = useState(10)

  useEffect(() => {
    // Load saved settings
    const savedWakeUp = localStorage.getItem('wakeUpTime')
    if (savedWakeUp) {
      setWakeUpTime(savedWakeUp)
    }

    const savedRoutine = localStorage.getItem('morningRoutine')
    if (savedRoutine) {
      setRoutineTasks(JSON.parse(savedRoutine))
    }
  }, [])

  const handleSaveWakeUpTime = () => {
    localStorage.setItem('wakeUpTime', wakeUpTime)
    alert('Wake-up time saved!')
  }

  const handleAddTask = () => {
    if (newTaskName.trim()) {
      const newTask = {
        name: newTaskName.trim(),
        duration: parseInt(newTaskDuration) || 0
      }
      const updatedTasks = [...routineTasks, newTask]
      setRoutineTasks(updatedTasks)
      localStorage.setItem('morningRoutine', JSON.stringify(updatedTasks))
      setNewTaskName('')
      setNewTaskDuration(10)
    }
  }

  const handleRemoveTask = (index) => {
    const updatedTasks = routineTasks.filter((_, i) => i !== index)
    setRoutineTasks(updatedTasks)
    localStorage.setItem('morningRoutine', JSON.stringify(updatedTasks))
  }

  const handleMoveTask = (index, direction) => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === routineTasks.length - 1)
    ) {
      return
    }

    const updatedTasks = [...routineTasks]
    const newIndex = direction === 'up' ? index - 1 : index + 1
    ;[updatedTasks[index], updatedTasks[newIndex]] = [
      updatedTasks[newIndex],
      updatedTasks[index]
    ]
    setRoutineTasks(updatedTasks)
    localStorage.setItem('morningRoutine', JSON.stringify(updatedTasks))
  }

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <div className="settings-section">
        <h2>⏰ Wake-Up Time</h2>
        <div className="wake-up-setting">
          <input
            type="time"
            value={wakeUpTime}
            onChange={(e) => setWakeUpTime(e.target.value)}
            className="time-input"
          />
          <button className="btn btn-primary" onClick={handleSaveWakeUpTime}>
            Save
          </button>
        </div>
        <p className="setting-description">
          Set your target wake-up time to help establish a consistent morning routine.
        </p>
      </div>

      <div className="settings-section">
        <h2>📋 Morning Routine Tasks</h2>
        <p className="setting-description">
          Add tasks to your morning routine. You can set a duration for each task to track your time.
        </p>

        <div className="add-task-form">
          <input
            type="text"
            value={newTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
            placeholder="Task name (e.g., Shower, Breakfast)"
            className="input-field"
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
          />
          <input
            type="number"
            value={newTaskDuration}
            onChange={(e) => setNewTaskDuration(e.target.value)}
            placeholder="Duration (min)"
            min="1"
            max="120"
            className="input-field duration-input"
          />
          <button
            className="btn btn-primary"
            onClick={handleAddTask}
            disabled={!newTaskName.trim()}
          >
            Add Task
          </button>
        </div>

        {routineTasks.length > 0 && (
          <div className="routine-tasks-list">
            {routineTasks.map((task, index) => (
              <div key={index} className="routine-task-item">
                <div className="task-order">{index + 1}</div>
                <div className="task-info">
                  <span className="task-name">{task.name}</span>
                  {task.duration > 0 && (
                    <span className="task-duration">{task.duration} min</span>
                  )}
                </div>
                <div className="task-actions">
                  <button
                    className="btn-icon"
                    onClick={() => handleMoveTask(index, 'up')}
                    disabled={index === 0}
                    title="Move up"
                  >
                    ↑
                  </button>
                  <button
                    className="btn-icon"
                    onClick={() => handleMoveTask(index, 'down')}
                    disabled={index === routineTasks.length - 1}
                    title="Move down"
                  >
                    ↓
                  </button>
                  <button
                    className="btn-icon btn-danger"
                    onClick={() => handleRemoveTask(index)}
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {routineTasks.length === 0 && (
          <p className="empty-state">No tasks added yet. Add your first task above!</p>
        )}
      </div>

      <div className="settings-section">
        <h2>🔔 Notifications</h2>
        <p className="setting-description">
          Enable browser notifications to receive alerts when timers complete.
        </p>
        <button
          className="btn btn-secondary"
          onClick={async () => {
            if ('Notification' in window) {
              const permission = await Notification.requestPermission()
              if (permission === 'granted') {
                alert('Notifications enabled!')
              } else {
                alert('Notifications were blocked. Please enable them in your browser settings.')
              }
            } else {
              alert('Your browser does not support notifications.')
            }
          }}
        >
          Enable Notifications
        </button>
      </div>
    </div>
  )
}

export default Settings
