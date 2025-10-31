// src/components/TaskForm.jsx
import { useState } from "react";
import axios from "axios";

const TaskForm = ({ fetchTasks }) => {
  const [title, setTitle] = useState("");
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/tasks",
        { title },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input type="text" placeholder="New Task" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <br></br>
      <button type="submit">Add Task</button>
    </form>
  );
};

export default TaskForm;
