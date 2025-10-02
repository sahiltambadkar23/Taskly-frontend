import React, { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { FiPlus, FiTrash2, FiEdit } from "react-icons/fi";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState("");
  const [newNote, setNewNote] = useState({ title: "", content: "" });
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  
  const load = async (q = "") => {
    try {
      const res = await api.get("/notes", { params: { q } });
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newNote.title || !newNote.content) return;

    try {
      if (editingNote) {
        const res = await api.put(`/notes/${editingNote._id}`, newNote);
        setNotes((prev) =>
          prev.map((n) => (n._id === editingNote._id ? res.data : n))
        );
        setEditingNote(null);
      } else {
        const res = await api.post("/notes", newNote);
        setNotes((prev) => [res.data, ...prev]);
      }
      setNewNote({ title: "", content: "" });
      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  
  const handleEdit = (note) => {
    setNewNote({ title: note.title, content: note.content });
    setEditingNote(note);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto p-6">
        
        <div className="flex justify-between items-center mb-6">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              load(e.target.value);
            }}
            placeholder="Search notes..."
            className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingNote(null);
              setNewNote({ title: "", content: "" });
            }}
            className="ml-4 bg-indigo-600 text-white p-3 rounded-full shadow-md hover:bg-indigo-700 transition transform hover:scale-110"
          >
            <FiPlus size={20} />
          </button>
        </div>

       
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-6 bg-white p-6 rounded-xl shadow-lg max-w-lg mx-auto"
          >
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              {editingNote ? "Edit Note" : "Add a New Note"}
            </h2>
            <input
              value={newNote.title}
              onChange={(e) =>
                setNewNote((s) => ({ ...s, title: e.target.value }))
              }
              placeholder="Note Title"
              className="w-full px-4 py-3 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
            <textarea
              value={newNote.content}
              onChange={(e) =>
                setNewNote((s) => ({ ...s, content: e.target.value }))
              }
              placeholder="Note Content"
              rows={4}
              className="w-full px-4 py-3 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
            <div className="flex justify-between items-center">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-semibold shadow-md transition transform hover:scale-105">
                {editingNote ? "Update Note" : "Add Note"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingNote(null);
                  setNewNote({ title: "", content: "" });
                }}
                className="text-red-500 hover:underline"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

       
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.length === 0 && (
            <div className="text-center col-span-full text-gray-500">
              No notes yet — create one!
            </div>
          )}
          {notes.map((note) => (
            <div
              key={note._id}
              className="p-5 bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:scale-105 relative"
            >
              <h3 className="font-semibold text-lg text-gray-800 mb-2">
                {note.title}
              </h3>
              <p className="text-gray-600 mb-4">{note.content}</p>
              <div className="absolute top-3 right-3 flex gap-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(note._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
