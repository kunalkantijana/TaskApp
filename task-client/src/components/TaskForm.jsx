import { useState } from "react";
import api from "../api/axios";

export default function TaskForm({ onCreated }) {
  const [form, setForm] = useState({ title: "", description: "", status: "todo", dueDate: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title) return;
    setLoading(true);
    try {
      await api.post("/api/tasks", { ...form, dueDate: form.dueDate || null });
      setForm({ title: "", description: "", status: "todo", dueDate: "" });
      onCreated?.();
    } finally { setLoading(false); }
  };

  return (
    <form className="card mb-4 grid md:grid-cols-4 gap-3" onSubmit={submit}>
      <input className="input md:col-span-1" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
      <input className="input md:col-span-1" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
      <select className="input" value={form.status} onChange={e=>setForm({...form, status:e.target.value})}>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <div>
        <input className="input" type="date" value={form.dueDate} onChange={e=>setForm({...form, dueDate:e.target.value})} />
        <div className="mt-2 text-right">
          <button className="btn bg-blue-600 text-white" type="submit" disabled={loading}>{loading ? "Adding..." : "Add Task"}</button>
        </div>
      </div>
    </form>
  );
}
