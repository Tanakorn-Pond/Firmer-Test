import FormLog from "../components/FormLog";

function App() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-min">
        <header className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-2xl shadow-slate-950/60">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Log Viewer
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white md:text-3xl">
            Log Dashboard
          </h1>
        </header>
        <FormLog />
      </div>
    </main>
  );
}

export default App;
