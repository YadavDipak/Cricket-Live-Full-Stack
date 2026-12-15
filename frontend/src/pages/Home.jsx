import { useEffect, useState } from "react";

import { getLiveMatches } from "../services/cricketApi";
import MatchCard from "../components/MatchCard";
import Loading from "../components/Loading";
import getCricketApiErrorMessage from "../utils/getCricketApiErrorMessage";

const Home = ({ onSelectMatch }) => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadMatches = async () => {
      try {
        const response = await getLiveMatches();

        if (isMounted) {
          setMatches(response.data || []);
        }
      } catch (err) {
        console.error(err);

        if (isMounted) {
          setError(
            getCricketApiErrorMessage(
              err,
              "Unable to load cricket matches. Please try again."
            )
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadMatches();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Live Cricket Scores
        </h1>
        <p className="mt-2 text-slate-500">
          Follow the latest cricket matches and scores.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {!error && matches.length === 0 && (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <div className="text-5xl">🏏</div>
          <h2 className="mt-4 text-xl font-semibold text-slate-800">
            No matches available
          </h2>
          <p className="mt-2 text-slate-500">
            There are currently no matches returned by the cricket API.
          </p>
        </div>
      )}

      {matches.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              onSelect={onSelectMatch}
            />
          ))}
        </div>
      )}
    </main>
  );
};

export default Home;