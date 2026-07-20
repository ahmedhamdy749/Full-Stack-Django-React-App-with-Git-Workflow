import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/todos/')
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Error fetching data:", err))
  }, [])

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>قائمة المهام - مشروع Full-Stack 🚀</h1>
      <p>بيانات حقيقية قادمة من Django REST API:</p>
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ 
            background: '#f4f4f4', 
            margin: '10px auto', 
            padding: '10px 20px', 
            borderRadius: '8px',
            maxWidth: '400px',
            color: '#333'
          }}>
            {todo.title} {todo.completed ? "✅" : "⏳"}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App