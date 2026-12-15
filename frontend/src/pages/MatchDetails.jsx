import { useEffect, useState } from "react";
import { getMatchDetails } from "../services/cricketApi";
import Loading from "../components/Loading";
import getCricketApiErrorMessage from "../utils/getCricketApiErrorMessage";

const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  return value;
};

const getTeamInnings = (innings, teamName) =>
  innings.filter((inning) =>
    inning.inning?.toLowerCase().includes(teamName.toLowerCase())
  );

const BattingTable = ({ innings }) => (
  <div className="space-y-5">
    {innings.map((inning, index) => (
      <section
        key={`${inning.inning}-${index}`}
        className="overflow-hidden rounded-xl border border-slate-200"
      >
        <h3 className="bg-slate-50 px-4 py-3 font-semibold text-slate-800">
          {inning.inning}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Batter</th>
                <th className="px-3 py-3">Dismissal</th>
                <th className="px-3 py-3 text-right">R</th>
                <th className="px-3 py-3 text-right">B</th>
                <th className="px-3 py-3 text-right">4s</th>
                <th className="px-3 py-3 text-right">6s</th>
                <th className="px-4 py-3 text-right">SR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(inning.batting || []).map((player, playerIndex) => (
                <tr key={player.batsman?.id || `${player.batsman?.name}-${playerIndex}`}>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {formatValue(player.batsman?.name)}
                  </td>
                  <td className="px-3 py-3 text-slate-500">
                    {formatValue(player["dismissal-text"] || player.dismissal)}
                  </td>
                  <td className="px-3 py-3 text-right font-semibold">{formatValue(player.r)}</td>
                  <td className="px-3 py-3 text-right">{formatValue(player.b)}</td>
                  <td className="px-3 py-3 text-right">{formatValue(player["4s"])}</td>
                  <td className="px-3 py-3 text-right">{formatValue(player["6s"])}</td>
                  <td className="px-4 py-3 text-right">{formatValue(player.sr)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    ))}
  </div>
);

const BowlingTable = ({ innings, label = "Bowling against" }) => (
  <div className="space-y-5">
    {innings.map((inning, index) => (
      <section
        key={`${inning.inning}-${index}`}
        className="overflow-hidden rounded-xl border border-slate-200"
      >
        <h3 className="bg-slate-50 px-4 py-3 font-semibold text-slate-800">
          {label} {inning.inning}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Bowler</th>
                <th className="px-3 py-3 text-right">O</th>
                <th className="px-3 py-3 text-right">M</th>
                <th className="px-3 py-3 text-right">R</th>
                <th className="px-3 py-3 text-right">W</th>
                <th className="px-4 py-3 text-right">Econ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(inning.bowling || []).map((player, playerIndex) => (
                <tr key={player.bowler?.id || `${player.bowler?.name}-${playerIndex}`}>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {formatValue(player.bowler?.name)}
                  </td>
                  <td className="px-3 py-3 text-right">{formatValue(player.o)}</td>
                  <td className="px-3 py-3 text-right">{formatValue(player.m)}</td>
                  <td className="px-3 py-3 text-right">{formatValue(player.r)}</td>
                  <td className="px-3 py-3 text-right font-semibold">{formatValue(player.w)}</td>
                  <td className="px-4 py-3 text-right">{formatValue(player.eco)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    ))}
  </div>
);

const MatchDetails = ({ match, onClose }) => {
  const [details, setDetails] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(match.teams?.[0] || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadDetails = async () => {
      try {
        const response = await getMatchDetails(match.id);

        if (isMounted) {
          setDetails(response.data || response);
        }
      } catch (err) {
        console.error(err);

        if (isMounted) {
          setError(
            getCricketApiErrorMessage(
              err,
              "Unable to load match details. Please try again."
            )
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDetails();

    return () => {
      isMounted = false;
    };
  }, [match.id]);

  const innings = details?.scorecard || [];
  const teams = details?.teams || match.teams || [];
  const opponentTeam = teams.find((team) => team !== selectedTeam) || "Opponent";
  const teamInfo = details?.teamInfo || match.teamInfo || [];
  const teamBattingInnings = getTeamInnings(innings, selectedTeam);
  const teamBowlingInnings = innings.filter(
    (inning) => !inning.inning?.toLowerCase().includes(selectedTeam.toLowerCase())
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onClose}
        className="mb-6 inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
      >
        Back to matches
      </button>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b bg-slate-950 px-6 py-5 text-white">
          <p className="text-sm font-semibold uppercase tracking-wide text-green-400">
            {match.matchType?.toUpperCase()}
          </p>
          <h1 className="mt-1 text-2xl font-bold">{match.name}</h1>
          <p className="mt-2 text-sm text-slate-300">
            {match.venue} - {match.date}
          </p>
        </div>

        {loading ? (
          <Loading />
        ) : error ? (
          <div className="m-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        ) : (
          <div className="p-6">
            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">Status</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {formatValue(details?.status || match.status)}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">Venue</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {formatValue(details?.venue || match.venue)}
                </p>
              </div>
            </div>

            {details?.tossWinner && (
              <div className="mb-6 rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">Toss</p>
                <p className="mt-1 text-slate-800">
                  {details.tossWinner} won the toss
                  {details.tossChoice ? ` and chose to ${details.tossChoice}` : ""}
                </p>
              </div>
            )}

            <section>
              <h2 className="text-xl font-bold text-slate-900">Team scorecards</h2>
              <p className="mt-1 text-sm text-slate-500">
                Select a team to view its batting and bowling records.
              </p>

              <div className="my-5 grid gap-3 sm:grid-cols-2" aria-label="Select team">
                {teams.map((team) => {
                  const isSelected = selectedTeam === team;
                  const info = teamInfo.find((item) => item.name === team);
                  const score = details?.score?.find((item) =>
                    item.inning?.toLowerCase().includes(team.toLowerCase())
                  );

                  return (
                    <button
                      key={team}
                      type="button"
                      onClick={() => setSelectedTeam(team)}
                      aria-pressed={isSelected}
                      className={`flex min-h-24 items-center justify-between gap-3 rounded-2xl border-2 px-4 py-4 text-left transition focus:outline-none focus:ring-4 focus:ring-green-100 ${
                        isSelected
                          ? "border-green-600 bg-green-50 shadow-md"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        {info?.img ? (
                          <img
                            src={info.img}
                            alt=""
                            className="h-12 w-12 shrink-0 rounded-full bg-white object-contain p-1"
                          />
                        ) : (
                          <span
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                              isSelected
                                ? "bg-green-700 text-white"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {team.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                        <span className="min-w-0">
                          <span className="block truncate font-bold text-slate-900">
                            {team}
                          </span>
                          {score ? (
                            <span className="mt-1 block text-sm text-slate-600">
                              {score.r}/{score.w} <span className="text-slate-400">·</span>{" "}
                              {score.o} overs
                            </span>
                          ) : (
                            <span className="mt-1 block text-sm text-slate-500">
                              View team scorecard
                            </span>
                          )}
                        </span>
                      </span>

                      <span
                        className={`flex shrink-0 items-center gap-2 text-xs font-bold ${
                          isSelected ? "text-green-800" : "text-slate-400"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <span className="hidden sm:inline">SELECTED</span>
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-700 text-white">
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-4 w-4"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.2 7.25a1 1 0 0 1-1.42.003L3.3 9.2a1 1 0 1 1 1.4-1.43l4.08 3.99 6.51-6.46a1 1 0 0 1 1.414-.006Z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </span>
                          </>
                        ) : (
                          <span className="hidden sm:inline">VIEW</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {teamBattingInnings.length === 0 && teamBowlingInnings.length === 0 ? (
                <p className="rounded-xl border border-slate-200 p-5 text-slate-500">
                  No player scorecard is available for this match yet.
                </p>
              ) : (
                <div className="space-y-8">
                  <div>
                    <h3 className="mb-3 text-lg font-bold text-slate-900">
                      {selectedTeam} batting
                    </h3>
                    {teamBattingInnings.length ? (
                      <>
                        <BattingTable innings={teamBattingInnings} />
                        <h4 className="mb-3 mt-5 text-base font-semibold text-slate-800">
                          {opponentTeam} bowling
                        </h4>
                        <BowlingTable
                          innings={teamBattingInnings}
                          label={`${opponentTeam} bowling during`}
                        />
                      </>
                    ) : (
                      <p className="rounded-xl border border-slate-200 p-4 text-slate-500">
                        No batting records available yet.
                      </p>
                    )}
                  </div>

                  <div>
                    <h3 className="mb-3 text-lg font-bold text-slate-900">
                      {selectedTeam} bowling
                    </h3>
                    {teamBowlingInnings.length ? (
                      <BowlingTable
                        innings={teamBowlingInnings}
                        label={`${selectedTeam} bowling during`}
                      />
                    ) : (
                      <p className="rounded-xl border border-slate-200 p-4 text-slate-500">
                        No bowling records available yet.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
};

export default MatchDetails;
