import { useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { setToken } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    const res = await api.post("/auth/login", form);
    setToken(res.data.token);
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold mb-4">Login</h1>

      <input
        name="email"
        placeholder="Email"
        className="input"
        onChange={change}
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        className="input mt-3"
        onChange={change}
      />

      <button onClick={submit} className="btn-primary mt-4 w-full">
        Login
      </button>
    </div>
  );
}
