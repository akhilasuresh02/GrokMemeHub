import { useState } from "react";
import api from "../api";
import MemeCard from "../components/MemeCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [memes, setMemes] = useState([]);

  const doSearch = async () => {
    const res = await api.get("/memes", { params: { q: query } });
    setMemes(res.data);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">

      <input
        placeholder="Search memes..."
        className="input w-full"
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={doSearch} className="btn-primary mt-3">
        Search
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {memes.map((m) => (
          <MemeCard key={m.id} meme={m} />
        ))}
      </div>
    </div>
  );
}
