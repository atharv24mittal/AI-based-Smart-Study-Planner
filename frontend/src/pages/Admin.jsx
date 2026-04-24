import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import {
  LayoutDashboard,
  BookOpen,
  Bell,
  BarChart3,
  Brain,
  User,
} from "lucide-react";

export default function Admin() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]); // 🔥 NEW
  const [editingUser, setEditingUser] = useState(null);

  // FETCH USERS
  const fetchUsers = async () => {
    const res = await API.get("/users");
    setUsers(res.data);
  };

  // 🔥 FETCH TASKS
  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchUsers();
    fetchTasks();
  }, []);

  // DELETE USER
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await API.delete(`/users/${id}`);
    fetchUsers();
  };

  // EDIT
  const handleEdit = (user) => setEditingUser({ ...user });

  const updateUser = async () => {
    await API.put(`/users/${editingUser.id}`, editingUser);
    setEditingUser(null);
    fetchUsers();
  };

  const pending = tasks.filter(t => t.status === "Pending").length;
  const completed = tasks.filter(t => t.status === "Completed").length;

  return (
    <div className="flex min-h-screen study-bg">

      {/* SIDEBAR */}
      <div className="w-64 sidebar p-5 hidden md:flex flex-col">
        <h2 className="text-xl font-bold mb-8 text-white">Study Planner</h2>

        <nav className="flex flex-col gap-4 text-white/90">
          <button onClick={() => navigate("/dashboard")} className="nav-item">
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button onClick={() => navigate("/study-plan")} className="nav-item">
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
          <button className="nav-active">
            <User size={18} /> Admin
          </button>
        </nav>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6">

        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        {/* 🔥 OVERVIEW */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="glass-card p-4">
            <h3>Total Users</h3>
            <p className="text-xl font-bold">{users.length}</p>
          </div>

          <div className="glass-card p-4">
            <h3>Pending Tasks</h3>
            <p className="text-xl font-bold text-red-500">{pending}</p>
          </div>

          <div className="glass-card p-4">
            <h3>Completed Tasks</h3>
            <p className="text-xl font-bold text-green-500">{completed}</p>
          </div>
        </div>

        {/* EDIT USER */}
        {editingUser && (
          <div className="glass-card p-4 mb-6">
            <input
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({ ...editingUser, email: e.target.value })
              }
              className="input-field mb-2"
            />

            <div className="flex gap-2">
              <button onClick={updateUser} className="btn-add">
                Save
              </button>
              <button onClick={() => setEditingUser(null)} className="cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* USERS */}
        <div className="glass-card p-5 mb-6">
          <h2 className="font-semibold mb-4">Users</h2>

          {users.map((u) => (
            <div key={u.id} className="task-card">
              <p><strong>{u.email}</strong></p>

              <div className="flex gap-2 mt-2">
                <button onClick={() => handleEdit(u)} className="edit-btn">
                  Edit
                </button>
                <button onClick={() => deleteUser(u.id)} className="delete-btn">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 🔥 TASKS (DEADLINES VIEW) */}
        <div className="glass-card p-5">
          <h2 className="font-semibold mb-4">All Tasks (Deadlines)</h2>

          {tasks.map((t) => (
            <div key={t.id} className="task-card">
              <p className="font-semibold">{t.name}</p>
              <p>{t.deadline}</p>
              <p className={t.status === "Pending" ? "text-red-500" : "text-green-500"}>
                {t.status}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .study-bg { background: linear-gradient(135deg, #eef2ff, #fdf2f8); }
        .sidebar { background: linear-gradient(180deg, #4f46e5, #9333ea); }
        .nav-item { padding:8px; border-radius:8px; display:flex; gap:8px; }
        .nav-active { background: rgba(255,255,255,0.2); padding:8px; border-radius:8px; }

        .glass-card { background:white; padding:16px; border-radius:12px; }
        .task-card { background:#fff; padding:10px; border-radius:8px; margin-bottom:10px; }

        .btn-add { background:#6366f1; color:white; padding:10px; border-radius:8px; }
        .cancel-btn { background:#9ca3af; color:white; padding:10px; border-radius:8px; }

        .edit-btn { background:#f59e0b; color:white; padding:5px 10px; border-radius:6px; }
        .delete-btn { background:#ef4444; color:white; padding:5px 10px; border-radius:6px; }

        .input-field { padding:10px; border:1px solid #ddd; border-radius:8px; }
      `}</style>
    </div>
  );
}