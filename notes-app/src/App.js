import React, { useState } from 'react';
import Note from './Note';
import TabHeader from './TabHeader';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [deletedNotes, setDeletedNotes] = useState([]);
  const [input, setInput] = useState('');
  const [activeTab, setActiveTab] = useState('active'); // 'active' or 'deleted'

  const addNote = () => {
    if (input.trim()) {
      setNotes([...notes, input]);
      setInput('');
    }
  };

  const deleteNote = (index) => {
    const noteToDelete = notes[index];
    setDeletedNotes([...deletedNotes, noteToDelete]);
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1>📝 Notes Manager</h1>

      <TabHeader activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === 'active' && (
        <>
          <div className="input-section">
            <input
              type="text"
              placeholder="Write a note..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={addNote}>Add</button>
          </div>

          <div className="notes-list">
            {notes.length === 0 && <p className="empty">No notes yet.</p>}
            {notes.map((note, index) => (
              <Note key={index} text={note} onDelete={() => deleteNote(index)} />
            ))}
          </div>
        </>
      )}

      {activeTab === 'deleted' && (
        <div className="notes-list">
          {deletedNotes.length === 0 && <p className="empty">No deleted notes.</p>}
          {deletedNotes.map((note, index) => (
            <div key={index} className="note deleted">
              <p>{note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
