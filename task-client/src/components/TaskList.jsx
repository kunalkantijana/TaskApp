import { useState } from "react";
import api from "../api/axios";

function TaskItem({ task, onChange }) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState(task);
  const save = async () => {
    await api.put(`/api/tasks/${task._id}`, local);
    setEditing(false);
    onChange?.();
  };
  const del = async () => {
    if (!confirm("Delete this task?")) return;
    await api.delete(`/api/tasks/${task._id}`);
    onChange?.();
  };

  return (
    <div className="card flex justify-between items-start">
      <div>
        {editing ? <input className="input mb-2" value={local.title} onChange={e=>setLocal({...local, title:e.target.value})} /> : <h3 className="font-semibold">{task.title}</h3>}
        {editing ? <textarea className="input mb-2" value={local.description} onChange={e=>setLocal({...local, description:e.target.value})} /> : <p className="text-gray-600 text-sm">{task.description}</p>}
        <div className="text-sm text-gray-600 mt-2">
          <span className="mr-3">Status: {editing ? (
            <select className="input inline-block w-auto" value={local.status} onChange={e=>setLocal({...local, status:e.target.value})}>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          ) : <span className="px-2 py-0.5 border rounded">{task.status}</span>}</span>
          {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
        </div>
      </div>

      <div className="flex gap-2">
        {editing ? (
          <>
            <button className="btn border" onClick={()=>setEditing(false)}>Cancel</button>
            <button className="btn bg-blue-600 text-white" onClick={save}>Save</button>
          </>
        ) : (
          <>
            <button className="btn border" onClick={()=>setEditing(true)}>Edit</button>
            <button className="btn border" onClick={del}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
}

export default function TaskList({ tasks, onChange }) {
  if (!tasks || tasks.length === 0) return <p className="text-center text-gray-500">No tasks found.</p>;
  return <div className="grid gap-3">{tasks.map(t => <TaskItem key={t._id} task={t} onChange={onChange} />)}</div>;
}
