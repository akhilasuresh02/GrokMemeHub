import { useEffect, useState } from "react";
import api from "../api";
import MemeCard from "../components/MemeCard";
import Hero from "../components/Hero";

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("latest");
  const [query, setQuery] = useState("");

  const fetchMemes = async (extra = {}) => {
    const res = await api.get("/memes", {
      params: {
        q: query || undefined,
        category: category || undefined,
        sort: sort === "trending" ? "trending" : undefined,
        ...extra,
      },
    });
    setMemes(res.data);
  };

  useEffect(() => {
    fetchMemes();
  }, [category, sort]);

  const react = async (id, type) => {
    await api.post(`/memes/react/${id}`, { type });
    fetchMemes();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">

      <Hero />

      {/* Search */}
      <div className="flex gap-3 mb-6 max-w-xl">
        <input
          className="input flex-1"
          placeholder="Search memes..."
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn-primary" onClick={() => fetchMemes()}>
          Search
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {["AI", "Grok", "xAI", "Futuristic"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat === category ? "" : cat)}
            className={`px-4 py-2 rounded-full border ${
              category === cat
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 dark:text-white"
            }`}
          >
            {cat}
          </button>
        ))}

        {/* Trending */}
        <button
          onClick={() => setSort("trending")}
          className={`px-4 py-2 rounded-full ${
            sort === "trending"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 dark:bg-gray-700 dark:text-white"
          }`}
        >
          🔥 Trending
        </button>

        {/* Latest */}
        <button
          onClick={() => setSort("latest")}
          className={`px-4 py-2 rounded-full ${
            sort === "latest"
              ? "bg-green-600 text-white"
              : "bg-gray-200 dark:bg-gray-700 dark:text-white"
          }`}
        >
          Latest
        </button>

        {/* Nearby */}
        <button
          onClick={() => {
            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition((pos) => {
                setSort("nearby");
                fetchMemes({
                  nearby: true,
                  lat: pos.coords.latitude,
                  long: pos.coords.longitude,
                });
              });
            }
          }}
          className="px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700"
        >
          📍 Nearby
        </button>
      </div>

      {/* Meme Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {memes.map((m) => (
          <MemeCard key={m.id} meme={m} onReact={react} />
        ))}
      </div>
    </div>
  );
}
