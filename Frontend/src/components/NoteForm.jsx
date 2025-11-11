import { useState } from "react";
import axios from "axios";

function NoteForm({ note }) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [reminder, setReminder] = useState(note?.reminder || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/api/notes", { title, content, reminder });
    alert("Note saved with reminder!");
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Write something..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <label>Set Reminder:</label>
      <input
        type="datetime-local"
        value={reminder}
        onChange={(e) => setReminder(e.target.value)}
      />

      <button type="submit">Save</button>
    </form>
  );
}

export default NoteForm;
