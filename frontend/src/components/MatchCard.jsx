const MatchCard = ({ match, onSelect }) => {
  const getTeamInfo = (teamName) =>
    match.teamInfo?.find((team) => team.name === teamName);

  const getTeamScore = (teamName) => {
    const score = match.score?.find((item) =>
      item.inning?.startsWith(teamName)
    );

    if (!score) {
      return null;
    }

    return {
      runs: score.r,
      wickets: score.w,
      overs: score.o,
    };
  };

  const team1 = match.teams?.[0];
  const team2 = match.teams?.[1];
  const matchType =
    match.matchType || match.name?.match(/\b(test|odi|t20i?)\b/i)?.[0];
  const team1Info = getTeamInfo(team1);
  const team2Info = getTeamInfo(team2);
  const team1Score = getTeamScore(team1);
  const team2Score = getTeamScore(team2);
  const isLive = match.matchStarted && !match.matchEnded;

  return (
    <button
      type="button"
      onClick={() => onSelect(match)}
      className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-600"
    >
      <div className="flex items-center justify-between border-b bg-slate-50 px-5 py-3">
        <span className="text-sm font-medium text-slate-500">
          {matchType?.toUpperCase() || "MATCH"}
        </span>

        {isLive ? (
          <span className="flex items-center gap-2 text-sm font-semibold text-red-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-600"></span>
            LIVE
          </span>
        ) : (
          <span className="text-sm font-medium text-slate-500">
            {match.matchEnded ? "COMPLETED" : "UPCOMING"}
          </span>
        )}
      </div>

      <div className="px-5 pt-5">
        <h2 className="text-center text-lg font-bold text-slate-800">
          {match.name}
        </h2>
        <p className="mt-1 text-center text-sm text-slate-500">
          {match.venue}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 px-5 py-6">
        <div className="flex flex-col items-center">
          {team1Info?.img && (
            <img
              src={team1Info.img}
              alt={team1}
              className="mb-3 h-16 w-16 object-contain"
            />
          )}
          <h3 className="text-center font-semibold text-slate-800">
            {team1}
          </h3>
          {team1Score && (
            <div className="mt-2 text-center">
              <p className="text-2xl font-bold text-slate-900">
                {team1Score.runs}/{team1Score.wickets}
              </p>
              <p className="text-sm text-slate-500">
                {team1Score.overs} overs
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center">
          {team2Info?.img && (
            <img
              src={team2Info.img}
              alt={team2}
              className="mb-3 h-16 w-16 object-contain"
            />
          )}
          <h3 className="text-center font-semibold text-slate-800">
            {team2}
          </h3>
          {team2Score && (
            <div className="mt-2 text-center">
              <p className="text-2xl font-bold text-slate-900">
                {team2Score.runs}/{team2Score.wickets}
              </p>
              <p className="text-sm text-slate-500">
                {team2Score.overs} overs
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="border-t bg-slate-50 px-5 py-4 text-center">
        <p className="text-sm font-medium text-slate-700">
          {match.status}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          {match.date}
        </p>
      </div>
    </button>
  );
};

export default MatchCard;