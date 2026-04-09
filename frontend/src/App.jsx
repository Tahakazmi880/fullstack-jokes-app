import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('https://official-joke-api.appspot.com/jokes/ten')
      .then((res) => {
        const formattedJokes = res.data.map((item) => ({
          id: item.id,
          title: item.type,
          joke: `${item.setup} - ${item.punchline}`
        }))

        setJokes(formattedJokes)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <div className="container">
      <h1>😂 Funny Jokes</h1>

      <div className="jokes-grid">
        {jokes.map((j) => (
          <div key={j.id} className="card">
            <h3>{j.title}</h3>
            <p>{j.joke}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App