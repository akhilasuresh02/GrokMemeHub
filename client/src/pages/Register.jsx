import { useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { setToken } = useContext(AuthContext);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    const res = await api.post("/auth/register", form);
    setToken(res.data.token);
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold mb-4">Create Account</h1>

      <input
        name="username"
        placeholder="Username"
        className="input"
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        className="input mt-3"
        onChange={handleChange}
      />
      <input
        name="password"
        placeholder="Password"
        type="password"
        className="input mt-3"
        onChange={handleChange}
      />

      <button onClick={submit} className="btn-primary mt-4 w-full">
        Register
      </button>
    </div>
  );
}
