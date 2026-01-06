import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000/task";

export default function Task() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [search, setSearch] = useState("");

  const fetchTasks = async (query = "") => {
    const res = await axios.get(`${API}/search`, {
      params: { q: query },
    });
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    await axios.post(`${API}/add`, { title, category });
    setTitle("");
  };

  return (
    <div style={{ width: "420px", margin: "30px auto" }}>
      <h2>Smart Task Manager</h2>

      <form
        onSubmit={addTask}
        style={{
          marginTop: 10,
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Work</option>
          <option>Personal</option>
          <option>Urgent</option>
        </select>

        <button type="submit">Add</button>
      </form>
      <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="button" onClick={() => fetchTasks(search)}>
          Search
        </button>
      </div>

      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
            <strong>{t.title}</strong> — {t.category}
            {t.isCompleted && " ✔"}
          </li>
        ))}
      </ul>
    </div>
  );
}
