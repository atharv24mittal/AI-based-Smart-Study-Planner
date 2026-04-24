import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import {
  LayoutDashboard,
  BookOpen,
  Bell,
  BarChart3,
  Brain,
  Plus,
  CheckCircle,
} from "lucide-react";

export default function StudyPlan() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [deadline, setDeadline] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  // FETCH TASKS (sorted by deadline)
  const fetchTasks = () => {
    API.get("/tasks")
      .then((res) => {
        const sorted = res.data.sort(
          (a, b) => new Date(a.deadline) - new Date(b.deadline)
        );
        setTasks(sorted);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD TASK
  const addTask = async () => {
    if (!newTask || !deadline) {
      alert("Please enter task and deadline");
      return;
    }

    try {
      await API.post("/tasks", {
        name: newTask,
        subject: "General",
        deadline,
        status: "Pending",
      });

      setNewTask("");
      setDeadline("");
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // COMPLETE TASK
  const markComplete = async (task) => {
    await API.put(`/tasks/${task.id}`, {
      ...task,
      status: "Completed",
    });
    fetchTasks();
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // EDIT TASK
  const handleEdit = (task) => setEditingTask({ ...task });

  const updateTask = async () => {
    await API.put(`/tasks/${editingTask.id}`, editingTask);
    setEditingTask(null);
    fetchTasks();
  };

  const pendingTasks = tasks.filter((t) => t.status === "Pending");
  const completedTasks = tasks.filter((t) => t.status === "Completed");

  return (
    <div className="flex min-h-screen study-bg">

      {/* SIDEBAR */}
      <div className="w-64 sidebar p-5 hidden md:flex flex-col">
        <h2 className="text-xl font-bold mb-8 text-white">Study Planner</h2>

        <nav className="flex flex-col gap-4 text-white/90">
          <button onClick={() => navigate("/dashboard")} className="nav-item">
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button className="nav-active">
            <BookOpen size={18} /> Study Plan
          </button>
          <button onClick={() => navigate("/scheduler")} className="nav-item">
            <Brain size={18} /> AI Scheduler
          </button>
          <button onClick={() => navigate("/progress")} className="nav-item">
            <BarChart3 size={18} /> Progress
          </button>
          <button onClick={() => navigate("/notifications")} className="nav-item">
            <Bell size={18} /> Notifications
          </button>
        </nav>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <h1 className="text-3xl font-bold mb-6">Study Plan</h1>

        {/* ADD TASK */}
        <div className="flex gap-3 mb-6">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter task..."
            className="input-field"
          />

          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="input-field"
          />

          <button onClick={addTask} className="btn-add">
            <Plus size={18} /> Add
          </button>
        </div>

        {/* EDIT BOX */}
        {editingTask && (
          <div className="glass-card p-4 mb-6">
            <h3 className="font-semibold mb-2">Edit Task</h3>

            <input
              value={editingTask.name}
              onChange={(e) =>
                setEditingTask({ ...editingTask, name: e.target.value })
              }
              className="input-field mb-2"
            />

            <input
              type="date"
              value={editingTask.deadline}
              onChange={(e) =>
                setEditingTask({ ...editingTask, deadline: e.target.value })
              }
              className="input-field mb-2"
            />

            <div className="flex gap-2">
              <button onClick={updateTask} className="btn-add">
                Save
              </button>

              <button
                onClick={() => setEditingTask(null)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* TASK COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* PENDING */}
          <div className="glass-card p-5">
            <h2 className="text-red-500 font-semibold mb-4">Pending Tasks</h2>

            {pendingTasks.length === 0 ? (
              <p className="text-gray-400">No pending tasks 🎉</p>
            ) : (
              pendingTasks.map((task) => (
                <div key={task.id} className="task-card">
                  <p className="font-semibold">{task.name}</p>
                  <p className="text-sm text-gray-500">{task.deadline}</p>

                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => markComplete(task)}
                      className="complete-btn"
                    >
                      Complete
                    </button>

                    <button
                      onClick={() => handleEdit(task)}
                      className="edit-btn"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* COMPLETED */}
          <div className="glass-card p-5">
            <h2 className="text-green-500 font-semibold mb-4">
              Completed Tasks
            </h2>

            {completedTasks.length === 0 ? (
              <p className="text-gray-400">No completed tasks</p>
            ) : (
              completedTasks.map((task) => (
                <div key={task.id} className="task-card done">
                  <div>
                    <p className="font-semibold">{task.name}</p>
                    <p className="text-sm text-gray-500">{task.deadline}</p>
                  </div>
                  <CheckCircle className="text-green-500" />
                </div>
              ))
            )}
          </div>
        </div>

        {/* TIP */}
        <div className="mt-8 insight-box">
          💡 Tip: Tasks are automatically prioritized based on deadlines
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .study-bg { background: linear-gradient(135deg, #eef2ff, #fdf2f8); }
        .sidebar { background: linear-gradient(180deg, #4f46e5, #9333ea); }
        .nav-item { padding:8px; border-radius:8px; display:flex; gap:8px; }
        .nav-item:hover { background: rgba(255,255,255,0.1); }
        .nav-active { background: rgba(255,255,255,0.2); padding:8px; border-radius:8px; display:flex; gap:8px; }

        .glass-card { background:white; padding:16px; border-radius:12px; }
        .input-field { padding:10px; border-radius:8px; border:1px solid #ddd; }
        .btn-add { background:#6366f1; color:white; padding:10px; border-radius:8px; }
        .cancel-btn { background:#9ca3af; color:white; padding:10px; border-radius:8px; }

        .task-card { background:#fff; padding:10px; border-radius:8px; margin-bottom:10px; }
        .task-card.done { background:#ecfdf5; }

        .complete-btn { background:#3b82f6; color:white; padding:5px 10px; border-radius:6px; }
        .edit-btn { background:#f59e0b; color:white; padding:5px 10px; border-radius:6px; }
        .delete-btn { background:#ef4444; color:white; padding:5px 10px; border-radius:6px; }

        .insight-box { background: linear-gradient(135deg, #4f46e5, #9333ea); color:white; padding:16px; border-radius:12px; }
      `}</style>
    </div>
  );
}