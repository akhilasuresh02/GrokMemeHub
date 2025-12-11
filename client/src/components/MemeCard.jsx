export default function MemeCard({ meme, onReact }) {
  return (
    <div className="card relative overflow-hidden group">

      {/* Image with zoom animation */}
      <div className="overflow-hidden rounded-xl">
        <img
          src={meme.image_url}
          className="rounded-xl w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold mt-3 dark:text-white group-hover:text-indigo-400">
        {meme.title}
      </h2>

      {/* Caption */}
      <p className="text-gray-600 dark:text-gray-300 line-clamp-2">
        {meme.caption}
      </p>

      {/* Category + Reactions */}
      <div className="flex justify-between items-center mt-3">
        <span className="px-3 py-1 text-sm rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-800 dark:text-white">
          {meme.category}
        </span>

        <div className="flex gap-4 text-xl">
          <button onClick={() => onReact(meme.id, "laugh")} className="hover:scale-125">
            😂
          </button>
          <button onClick={() => onReact(meme.id, "robot")} className="hover:scale-125">
            🤖
          </button>
          <button onClick={() => onReact(meme.id, "think")} className="hover:scale-125">
            🤔
          </button>
        </div>
      </div>

    </div>
  );
}
