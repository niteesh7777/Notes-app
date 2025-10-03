import { useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

const App = () => {
  const [notes, setNotes] = useState([]);

  const deleteNote = (id) => {
    const confirmDeleteNote = window.confirm(
      "are you sure you want to delete this note?"
    );

    if (confirmDeleteNote) setNotes(notes.filter((note) => note.id != id));
  };
  return (
    <div className="max-w-lg mx-auto mt-10 bg-gray-100 p-6 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">📝notes app</h1>
      <NoteForm notes={notes} setNotes={setNotes} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
};

export default App;
