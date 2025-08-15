import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/api/auth/register", { name, email, password });
      login(res.data.token, res.data.user);
      nav("/");
    } catch (error) {
      setErr(error.response?.data?.message || "Registration failed");
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h2 className="text-2xl mb-3">Register</h2>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn bg-blue-600 text-white w-full">Register</button>
      </form>
      <p className="mt-3">Already have account? <Link to="/login" className="text-blue-600">Login</Link></p>
    </div>
  );
}
