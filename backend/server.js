import express from 'express'

const app = express()
const PORT = 3000

// sample jokes array (object format)
const jokes = [
  {
    id: 1,
    title: "programming",
    joke: "Why do programmers hate nature? - It has too many bugs."
  },
  {
    id: 2,
    title: "general",
    joke: "Why did the student eat his homework? - Because the teacher said it was a piece of cake."
  },
  {
    id: 3,
    title: "funny",
    joke: "I told my computer I need a break, and it said no problem — it froze."
  }
]

// API route
app.get('/api/jokes', (req, res) => {
  res.json(jokes)
})

// server start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})