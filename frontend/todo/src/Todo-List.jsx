import { useState, useEffect } from 'react'
import './Todo-list.css'

const API_BASE_URL = 'http://localhost:8000/api'

export default function TodoList() {
  const [tasks, setTasks] = useState([])
  const [categories, setCategories] = useState([])
  const [newTask, setNewTask] = useState('')
  const [newTaskDesc, setNewTaskDesc] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch tasks from backend
  useEffect(() => {
    fetchTasks()
    fetchCategories()
  }, [])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/tasks/`)
      if (!response.ok) throw new Error('Failed to fetch tasks')
      const data = await response.json()
      setTasks(data)
      setError('')
    } catch (err) {
      setError(err.message)
      console.error('Error fetching tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/`)
      if (!response.ok) throw new Error('Failed to fetch categories')
      const data = await response.json()
      setCategories(data)
    } catch (err) {
      console.error('Error fetching categories:', err)
    }
  }

  const addTask = async () => {
    if (newTask.trim() === '') {
      setError('Task title is required')
      return
    }
    if (!selectedCategory) {
      setError('Please select a category')
      return
    }
    if (!dueDate) {
      setError('Please select a due date')
      return
    }

    try {
      const response = await fetch(`${API_BASE_URL}/tasks/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newTask,
          description: newTaskDesc,
          category: parseInt(selectedCategory),
          due_date: dueDate,
          is_completed: false,
          level: 1,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(JSON.stringify(errorData))
      }

      const newTaskData = await response.json()
      setTasks([...tasks, newTaskData])
      setNewTask('')
      setNewTaskDesc('')
      setSelectedCategory('')
      setDueDate('')
      setError('')
    } catch (err) {
      setError(`Failed to add task: ${err.message}`)
      console.error('Error adding task:', err)
    }
  }

  const toggleTask = async (id) => {
    try {
      const task = tasks.find(t => t.id === id)
      const response = await fetch(`${API_BASE_URL}/tasks/${id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          is_completed: !task.is_completed,
        }),
      })

      if (!response.ok) throw new Error('Failed to update task')

      const updatedTask = await response.json()
      setTasks(tasks.map(t => (t.id === id ? updatedTask : t)))
      setError('')
    } catch (err) {
      setError(`Failed to update task: ${err.message}`)
      console.error('Error updating task:', err)
    }
  }

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}/`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete task')

      setTasks(tasks.filter(t => t.id !== id))
      setError('')
    } catch (err) {
      setError(`Failed to delete task: ${err.message}`)
      console.error('Error deleting task:', err)
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true
    if (filter === 'completed') return task.is_completed
    if (filter === 'incomplete') return !task.is_completed
    return false
  })

  return (
    <div className="todo-list">
      <h1>Todo List</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="todo-input">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Task title"
        />
        <input
          type="text"
          value={newTaskDesc}
          onChange={(e) => setNewTaskDesc(e.target.value)}
          placeholder="Task description"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.title}
            </option>
          ))}
        </select>
        <input
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button onClick={addTask} disabled={loading}>
          {loading ? 'Adding...' : 'Add'}
        </button>
      </div>

      <div className="todo-filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
        <button onClick={() => setFilter('incomplete')}>Incomplete</button>
      </div>

      <ul className="todo-items">
        {filteredTasks.map((task) => (
          <li key={task.id} className={task.is_completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={task.is_completed}
              onChange={() => toggleTask(task.id)}
            />
            <div className="task-info">
              <span className="task-title" onClick={() => toggleTask(task.id)}>
                {task.title}
              </span>
              <span className="task-description">{task.description}</span>
              <span className="task-category">
                Category: {categories.find(c => c.id === task.category)?.title || 'N/A'}
              </span>
              <span className="task-due">
                Due: {new Date(task.due_date).toLocaleString()}
              </span>
            </div>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {filteredTasks.length === 0 && (
        <p className="no-tasks">No tasks found</p>
      )}
    </div>
  )
}