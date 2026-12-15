import { useState } from "react";
import Home from "./pages/Home";
import MatchDetails from "./pages/MatchDetails";

function App() {
  const [selectedMatch, setSelectedMatch] = useState(null);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-slate-950 text-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏏</span>
            <div>
              <h1 className="text-xl font-bold">Cricket Live</h1>
              <p className="text-xs text-slate-400">Live cricket scores</p>
            </div>
          </div>
          <div className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold">
            LIVE
          </div>
        </div>
      </header>

      {selectedMatch ? (
        <MatchDetails
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
        />
      ) : (
        <Home onSelectMatch={setSelectedMatch} />
      )}
    </div>
  );
}

export default App;
