import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import { AuthContext } from "../context/AuthContext";

export default function EditMeme() {
  const { token } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [meme, setMeme] = useState({
    title: "",
    caption: "",
    category: "",
  });

  useEffect(() => {
    api.get("/memes", { params: { id } }).then((res) => {
      const found = res.data.find((m) => m.id == id);
      if (found) setMeme(found);
    });
  }, []);

  const handleChange = (e) =>
    setMeme({ ...meme, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    await api.put(
      `/memes/${id}`,
      {
        title: meme.title,
        caption: meme.caption,
        category: meme.category,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    navigate("/my");
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-xl">
      <h1 className="text-3xl font-bold mb-4">Edit Meme ✏️</h1>

      <input
        name="title"
        value={meme.title}
        onChange={handleChange}
        className="input"
        placeholder="Title"
      />

      <textarea
        name="caption"
        value={meme.caption}
        onChange={handleChange}
        className="input mt-3 h-24"
        placeholder="Caption"
      />

      <select
        name="category"
        value={meme.category}
        onChange={handleChange}
        className="input mt-3"
      >
        <option>AI</option>
        <option>Grok</option>
        <option>xAI</option>
        <option>Futuristic</option>
      </select>

      <button onClick={handleSubmit} className="btn-primary mt-4 w-full">
        Save Changes ✔️
      </button>
    </div>
  );
}
