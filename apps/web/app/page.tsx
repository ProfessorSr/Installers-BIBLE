export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center">
        Installers BIBLE
      </h1>
      <p className="text-lg md:text-2xl max-w-xl text-center opacity-80 mb-8">
        A modern command center for car audio & alarm professionals — data, tools,
        and community in one place.
      </p>
      <div className="flex gap-4 flex-wrap justify-center">
        <button className="px-6 py-3 rounded-full border border-zinc-700 hover:border-zinc-400 transition">
          View Platform Overview
        </button>
        <button className="px-6 py-3 rounded-full bg-zinc-100 text-black font-semibold hover:bg-white transition">
          Investor One-Pager
        </button>
      </div>
    </main>
  );
}
