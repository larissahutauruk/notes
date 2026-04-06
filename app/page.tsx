"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  // 1. Fungsi Ambil Data
  const fetchNotes = async () => {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // 2. Fungsi Simpan (Tambah atau Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editId ? "PUT" : "POST";
    const body = JSON.stringify({ id: editId, title, content });

    await fetch("/api/notes", {
      method,
      headers: { "Content-Type": "application/json" },
      body,
    });

    setTitle("");
    setContent("");
    setEditId(null);
    fetchNotes();
  };

  // 3. Fungsi Hapus
  const deleteNote = async (id: number) => {
    await fetch("/api/notes", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchNotes();
  };

  // 4. Masuk ke Mode Edit
  const startEdit = (note: any) => {
    setEditId(note.id);
    setTitle(note.title);
    setContent(note.content);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4 pb-20 font-sans">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          📒 My Simple Notes
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-2xl shadow-sm mb-8 flex flex-col gap-3 border-2 border-blue-100"
        >
          <h2 className="font-bold text-blue-600">
            {editId ? " sedang mengedit..." : "Buat Catatan Baru"}
          </h2>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul"
            className="w-full p-3 bg-gray-50 rounded-xl text-black outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tulis sesuatu..."
            className="w-full p-3 bg-gray-50 rounded-xl text-black outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            required
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className={`flex-1 ${
                editId ? "bg-orange-500" : "bg-blue-600"
              } text-white font-bold py-3 rounded-xl transition shadow-lg`}
            >
              {editId ? "Update Catatan" : "Simpan Catatan"}
            </button>
            {editId && (
              <button
                onClick={() => {
                  setEditId(null);
                  setTitle("");
                  setContent("");
                }}
                className="bg-gray-300 px-4 rounded-xl text-gray-700"
              >
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="grid gap-4">
          {notes.map((note: any) => (
            <div
              key={note.id}
              className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-lg font-bold text-gray-800">
                  {note.title}
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(note)}
                    className="p-2 bg-blue-50 text-blue-500 rounded-lg text-xs"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="p-2 bg-red-50 text-red-500 rounded-lg text-xs"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{note.content}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
