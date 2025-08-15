import { useEffect, useState } from "react";
import api from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import Pagination from "../components/Pagination";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({ status: "", q: "" });

  async function fetchTasks(p = page) {
    const params = { page: p, limit: 8 };
    if (filters.status) params.status = filters.status;
    if (filters.q) params.q = filters.q;
    try {
      const res = await api.get("/api/tasks", { params });
      setTasks(res.data.tasks || res.data.tasks);
      setPage(res.data.page || p);
      setPages(res.data.pages || Math.ceil((res.data.total || 0) / params.limit) || 1);
      setTotal(res.data.total || 0);
    } catch (e) { console.error(e); }
  }

  useEffect(() => { fetchTasks(1); }, [filters]);

  return (
    <div className="space-y-6">
      <div className="card flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Your Tasks</h2>
          <p className="text-sm text-gray-600">Total: {total}</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <input className="input" placeholder="Search..." value={filters.q} onChange={e=>setFilters({...filters, q:e.target.value})} />
          <select className="input" value={filters.status} onChange={e=>setFilters({...filters, status:e.target.value})}>
            <option value="">All</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>

      <TaskForm onCreated={() => fetchTasks(1)} />
      <TaskList tasks={tasks} onChange={() => fetchTasks(page)} />
      <Pagination page={page} pages={pages} onChange={(p) => { setPage(p); fetchTasks(p); }} />
    </div>
  );
}
