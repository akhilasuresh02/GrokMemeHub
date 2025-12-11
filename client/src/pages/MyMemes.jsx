import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api";
import { Link } from "react-router-dom";

export default function MyMemes() {
  const { user, token } = useContext(AuthContext);
  const [memes, setMemes] = useState([]);

  const fetchMyMemes = () => {
    api
      .get("/memes", { params: { uploader_id: user.id } })
      .then((res) => setMemes(res.data));
  };

  useEffect(() => {
    if (user) fetchMyMemes();
  }, [user]);

  const deleteMeme = async (id) => {
    if (!window.confirm("Delete this meme?")) return;

    await api.delete(`/memes/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchMyMemes();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 dark:text-white">My Memes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {memes.map((m) => (
          <div key={m.id} className="card">
            <img
              src={m.image_url}
              className="rounded-xl w-full h-56 object-cover"
            />
            <h2 className="font-bold text-xl mt-2 dark:text-white">
              {m.title}
            </h2>

            <div className="flex justify-between mt-3">
              <Link
                to={`/edit/${m.id}`}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
              >
                Edit
              </Link>

              <button
                onClick={() => deleteMeme(m.id)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
