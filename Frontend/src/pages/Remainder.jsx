import { useEffect, useState } from "react";
import axios from "axios";
import { Link ,useNavigate} from "react-router";

function Remainder() {
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    const fetchReminders = async () => {
      try {
        const { data } = await axios.get("api/notes");
        const now = new Date();

        // filter upcoming reminders
        const upcoming = data.filter(
          (n) => n.reminder && new Date(n.reminder) > now
        );
        setReminders(upcoming);
      } catch (error) {
        console.error("Error fetching reminders:", error);
      }
    };
    fetchReminders();
  }, []);

  return (
    <div className="p-4">
      <h2>⏰ Upcoming Reminders</h2>
      {reminders.length === 0 ? (
        <p>No upcoming reminders</p>
      ) : (
        reminders.map((r) => (
          <div
            key={r._id}
            className="border rounded-xl p-3 my-2 shadow-sm bg-white"
          >
            <strong>{r.title}</strong> —{" "}
            {new Date(r.reminder).toLocaleString()}
            <div className="mt-2">
              {/* 🔗 Link to update reminder */}
              <Link to={`/note/${r._id}/reminder`}>
                <button
                  style={{
                    backgroundColor: "#007bff",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Update Reminder
                </button>
              </Link>

              {/* Optional: Link to view full note */}
              <Link to={`/note/${r._id}`} style={{ marginLeft: "10px" }}>
                <button
                  style={{
                    backgroundColor: "#28a745",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  View Note
                </button>
              </Link>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Remainder;
