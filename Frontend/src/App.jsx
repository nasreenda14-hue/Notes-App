import React from "react";
import { useState } from "react";
import "./App.css";
import axios from "axios";
import { useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const handleAddNote = () => {
    if (!title || !content) return;

    if (editId) {
      // UPDATE
      axios
        .put(`http://localhost:5000/notes/${editId}`, { title, content })
        .then((res) => {
          setNotes(
            notes.map((note) => (note._id === editId ? res.data : note)),
          );
          setEditId(null);
          setTitle("");
          setContent("");
        });
    } else {
      // CREATE
      axios
        .post("http://localhost:5000/notes", { title, content })
        .then((res) => {
          setNotes([...notes, res.data]);
          setTitle("");
          setContent("");
        });
    }
  };

  const handleDeleteNotes = (id) => {
    axios
      .delete(`http://localhost:5000/notes/${id}`)
      .then((res) => {
        setNotes(notes.filter((note) => note._id !== id));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleEditNotes = (id) => {
    const noteToEdit = notes.find((note) => note._id === id);
    setTitle(noteToEdit.title);
    setContent(noteToEdit.content);
    setEditId(id);
  };

  useEffect(() => {
    axios
      .get("http://localhost:5000/notes")
      .then((res) => {
        setNotes(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="container">
      <h2>Note App</h2>
      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter Note Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <button onClick={handleAddNote}>
        {editId ? "Update Note" : "Add Note"}
      </button>
      <div className="notes">
        {notes.map((note) => (
          <div className="card" key={note._id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>

            <button
              className="del-btn"
              onClick={() => handleDeleteNotes(note._id)}
            >
              Delete
            </button>
            <button
              className="edit-btn"
              onClick={() => handleEditNotes(note._id)}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;
