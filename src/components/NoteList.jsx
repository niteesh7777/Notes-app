const NoteList = ({ notes, deleteNote }) => {
  if (notes.length == 0) {
    return <p className="text-center text-gray-400">No Notes Yet</p>;
  }
  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <div
          key={note.id}
          className="bg-white shadow-md p-4 border-l-4 rounded-lg "
          style={{
            borderLeftColor:
              note.priority == "High"
                ? "red"
                : note.priority == "Medium"
                ? "orange"
                : "green",
          }}
        >
          <h2 className="font-bold text-lg">{note.title}</h2>
          <p className="text-sm text-gray-600">
            <strong>Priority: </strong>
            {note.priority}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Category: </strong>
            {note.category}
          </p>
          <p className="mt-4">{note.description}</p>
          <button
            className="text-red-500 mt-2 cursor-pointer transition hover:text-red-700"
            onClick={() => deleteNote(note.id)}
          >
            🗑️Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
