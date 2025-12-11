import audioFile from "../assets/why-memes-rule-ai.mp3";

export default function Hero() {
  return (
    <div className="mb-10 rounded-2xl p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">

        {/* Left Side Text */}
        <div>
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">
            Welcome to <span className="text-yellow-300">GrokMemeHub</span> 🎉
          </h1>

          <p className="text-lg mb-4">
            Where CHRIST University students explore hilarious AI-generated memes,
            powered by creativity, chaos, and Grok’s questionable sense of humor 🤖✨
          </p>

          <audio controls className="mt-3 w-full opacity-90 hover:opacity-100">
            <source src={audioFile} type="audio/mpeg" />
          </audio>

          <p className="text-sm mt-2 opacity-80">
            🎧 “Why Memes Rule AI” — special narration
          </p>
        </div>

        {/* Right Side YouTube video */}
        <div className="rounded-xl overflow-hidden shadow-2xl">
          <iframe
            className="w-full h-64 lg:h-80"
            src="https://www.youtube.com/embed/PkZNo7MFNFg"
            title="Grok Funniest Moments"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

      </div>
    </div>
  );
}
