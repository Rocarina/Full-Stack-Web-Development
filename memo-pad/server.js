const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory notes array
let memoNotes = [];

// GET /notes - Return all notes
app.get('/', (req, res) => {
  res.send('📒 Welcome to Memo Pad! Use /notes to view or add notes.');
});


// POST /notes - Add a new note
app.post('/notes', (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required.' });
  }

  const newNote = {
    id: memoNotes.length + 1,
    title,
    content,
  };

  memoNotes.push(newNote);
  res.status(201).json(newNote);
});


app.listen(PORT, () => {
  console.log(`📒 Memo Pad server is running on http://localhost:${PORT}`);
});
