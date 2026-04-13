import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [summarizing, setSummarizing] = useState('');

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get(API_URL);
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setLoading(true);
    try {
      await axios.post(API_URL, { title, content });
      setTitle('');
      setContent('');
      fetchNotes();
    } catch (error) {
      console.error('Error creating note:', error);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchNotes();
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const handleSummarize = async (id) => {
    setSummarizing(id);
    try {
      await axios.post(`${API_URL}/${id}/summarize`);
      fetchNotes();
    } catch (error) {
      console.error('Error summarizing:', error);
    }
    setSummarizing('');
  };

  return (
    <div className="app">
      <header>
        <h1>AI Smart Notes</h1>
        <p>Create notes and let AI summarize them for you</p>
      </header>

      <div className="form-container">
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
        />
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Saving...' : '+ Add Note'}
        </button>
      </div>

      <div className="notes-list">
        {notes.length === 0 && <p className="empty">No notes yet. Create one above!</p>}

        {notes.map((note) => (
          <div key={note._id} className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>

            {note.aiSummary && (
              <div className="ai-summary">
                <strong>AI Summary:</strong>
                <p>{note.aiSummary}</p>
              </div>
            )}

            <div className="note-actions">
              <button
                className="summarize-btn"
                onClick={() => handleSummarize(note._id)}
                disabled={summarizing === note._id}
              >
                {summarizing === note._id ? 'Summarizing...' : 'AI Summarize'}
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(note._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
