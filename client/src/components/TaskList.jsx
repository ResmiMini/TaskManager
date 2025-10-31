// src/components/TaskList.jsx
import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TaskList = ({ tasks, fetchTasks }) => {
  const token = localStorage.getItem("token");
  const [editTaskId, setEditTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // ✅ Delete Task
  const deleteTask = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(res.data.message || "Task deleted successfully!");
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to delete task");
    }
  };

  // ✅ Start Editing
  const startEdit = (task) => {
    setEditTaskId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  };

  // ✅ Save Updated Task
  const saveEdit = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/tasks/${id}`,
        { title: editTitle, description: editDescription },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data.message || "✅ Task updated successfully!");
      setEditTaskId(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to update task");
    }
  };

  return (
    <div className="task-list-container">
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id}>
            {editTaskId === task._id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Edit title"
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  placeholder="Edit description"
                />
                <button onClick={() => saveEdit(task._id)}>Save</button>
                <button onClick={() => setEditTaskId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <h4>{task.title}</h4>
                <p>{task.description}</p>
                <button onClick={() => startEdit(task)}>Edit</button>
                <button onClick={() => deleteTask(task._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} />
    </div>
  );
};

export default TaskList;
