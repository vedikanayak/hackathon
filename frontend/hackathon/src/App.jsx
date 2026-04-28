export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-10 max-w-md text-center">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
          React + Tailwind Works 🚀
        </h1>

        <p className="text-red-600 text-lg mb-6">
          Your frontend setup is running perfectly.
        </p>

        <button className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 font-semibold shadow-lg hover:scale-105">
          Test Successful
        </button>
      </div>
    </div>
  );
}