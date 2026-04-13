import { useState } from 'react'
import './App.css'

function App() {
  const [status, setStatus] = useState(true)

  const onToggler = () => {
    setStatus(!status)
  }

  return (
    <div className={status ? 'dark' : 'light'}>
      <div className="box">
        <i className={`${status ? "ri-lightbulb-line glow jump" : "ri-lightbulb-flash-line"}`}></i>
        <button onClick={onToggler}>
          {status ? "ON" : "OFF"}
        </button>

      </div>
    </div>
  )
}

export default App