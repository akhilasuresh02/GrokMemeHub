import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api";
import MemeCard from "../components/MemeCard";

export default function MyReactions() {
  const { user, token } = useContext(AuthContext);
  const [memes, setMemes] = useState([]);

  useEffect(() => {
    if (!user) return;
    api
      .get(`/memes/reactions/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setMemes(res.data));
  }, [user]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 dark:text-white">
        My Reactions ❤️
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {memes.map((m) => (
          <MemeCard key={m.id} meme={m} />
        ))}
      </div>
    </div>
  );
}
