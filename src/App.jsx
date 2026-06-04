import { useState } from 'react'
import './App.css'

const initialTodos = [
  { id: 1, text: 'Review today', completed: false },
  { id: 2, text: 'Plan dinner', completed: true },
]

function App() {
  const [todos, setTodos] = useState(initialTodos)
  const [newTodo, setNewTodo] = useState('')

  const remainingCount = todos.filter((todo) => !todo.completed).length

  function addTodo(event) {
    event.preventDefault()
    const text = newTodo.trim()

    if (!text) {
      return
    }

    setTodos((currentTodos) => [
      {
        id: Date.now(),
        text,
        completed: false,
      },
      ...currentTodos,
    ])
    setNewTodo('')
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  return (
    <main className="todo-shell">
      <section className="todo-app" aria-labelledby="todo-title">
        <div className="todo-header">
          <p className="eyebrow">Mobile Todo</p>
          <h1 id="todo-title">Today</h1>
          <p className="todo-count">
            {remainingCount} {remainingCount === 1 ? 'task' : 'tasks'} left
          </p>
        </div>

        <form className="todo-form" onSubmit={addTodo}>
          <label className="sr-only" htmlFor="todo-input">
            New todo
          </label>
          <input
            id="todo-input"
            type="text"
            value={newTodo}
            onChange={(event) => setNewTodo(event.target.value)}
            placeholder="Add a task"
          />
          <button type="submit">Add</button>
        </form>

        <ul className="todo-list" aria-label="Todo list">
          {todos.map((todo) => (
            <li className="todo-item" key={todo.id}>
              <button
                type="button"
                className={`check-button ${todo.completed ? 'is-done' : ''}`}
                aria-label={
                  todo.completed ? 'Mark as incomplete' : 'Mark as complete'
                }
                onClick={() => toggleTodo(todo.id)}
              >
                <span aria-hidden="true"></span>
              </button>

              <span className={todo.completed ? 'todo-text is-done' : 'todo-text'}>
                {todo.text}
              </span>

              <button
                type="button"
                className="delete-button"
                aria-label={`Delete ${todo.text}`}
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
