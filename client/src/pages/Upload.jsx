import { useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    caption: "",
    category: "AI",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (e.target.name === "caption" && e.target.value.length > 140) {
      setError("Caption cannot exceed 140 characters.");
    } else {
      setError("");
    }
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!image) {
      setError("Please select an image.");
      return;
    }

    if (!form.title || !form.caption) {
      setError("All fields are required.");
      return;
    }

    const data = new FormData();
    data.append("title", form.title);
    data.append("caption", form.caption);
    data.append("category", form.category);
    data.append("image", image);

    try {
      await api.post("/memes/upload", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/"); // go back home after upload
    } catch (err) {
      console.error(err);
      setError("Upload failed. Try again.");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-4 dark:text-white">
        Upload Meme 🚀
      </h1>

      {preview && (
        <img
          src={preview}
          className="rounded-xl mb-4 w-full h-64 object-cover shadow"
        />
      )}

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
        className="block mb-4 p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:text-white"
      />

      <input
        type="text"
        name="title"
        placeholder="Meme Title"
        className="input mt-3"
        onChange={handleChange}
      />

      <textarea
        name="caption"
        placeholder="Funny caption... (max 140 chars)"
        className="input mt-3 h-24"
        onChange={handleChange}
      ></textarea>

      <select
        name="category"
        className="input mt-3"
        onChange={handleChange}
      >
        <option>AI</option>
        <option>Grok</option>
        <option>xAI</option>
        <option>Futuristic</option>
      </select>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      <button onClick={handleSubmit} className="btn-primary mt-4 w-full">
        Upload 🎉
      </button>
    </div>
  );
}
