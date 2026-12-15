const axios = require("axios");

let cachedData = null;
let lastFetchTime = 0;
const matchScorecardCache = new Map();

const CACHE_DURATION =
    Number(process.env.CACHE_DURATION_MINUTES || 15) * 60 * 1000;

const getLiveMatches = async () => {
    try {
        const now = Date.now();

        if (
            cachedData &&
            now - lastFetchTime < CACHE_DURATION
        ) {
            console.log("Returning cached cricket data");

            return cachedData;
        }

        console.log("Fetching fresh data from CricketData...");

        let responseData;
        let firstResponseData;
        const matches = [];
        let totalRows;
        let offset = 0;

        do {
            const response = await axios.get(process.env.CRICKET_API_URL, {
                params: {
                    apikey: process.env.CRICKET_API_KEY,
                    offset
                }
            });

            responseData = response.data;
            if (offset === 0) {
                firstResponseData = responseData;
            }

            if (
                responseData?.status !== "success" ||
                !Array.isArray(responseData.data)
            ) {
                throw new Error(
                    responseData?.reason ||
                    responseData?.message ||
                    "The cricket provider did not return match data."
                );
            }

            if (totalRows === undefined) {
                totalRows = Number(responseData.info?.totalRows);

                if (!Number.isFinite(totalRows) || totalRows < 0) {
                    throw new Error(
                        "The cricket provider did not report the total number of matches."
                    );
                }
            }

            if (responseData.data.length === 0 && offset < totalRows) {
                throw new Error(
                    "The cricket provider returned an empty page before all matches were fetched."
                );
            }

            matches.push(...responseData.data);
            offset += responseData.data.length;
        } while (offset < totalRows);

        cachedData = {
            ...firstResponseData,
            data: matches
        };
        lastFetchTime = now;

        return cachedData;

    } catch (error) {
        console.error(
            "Cricket API Error:",
            error.response?.data || error.message
        );

        if (cachedData) {
            console.log("Returning old cached data");
            return cachedData;
        }

        throw new Error(
            error.response?.data?.reason ||
            error.message ||
            "Unable to fetch live cricket data"
        );
    }
};

const getMatchDetails = async (matchId) => {
    const cachedScorecard = matchScorecardCache.get(matchId);

    if (cachedScorecard) {
        return cachedScorecard;
    }

    const matchScorecardUrl = process.env.CRICKET_API_URL.replace(
        "/v1/currentMatches",
        "/v1/match_scorecard"
    );

    const response = await axios.get(matchScorecardUrl, {
        params: {
            apikey: process.env.CRICKET_API_KEY,
            id: matchId
        }
    });

    if (response.data?.status !== "success" || !response.data.data) {
        throw new Error(
            response.data?.reason ||
            response.data?.message ||
            "The cricket provider did not return a match scorecard."
        );
    }

    matchScorecardCache.set(matchId, response.data);

    setTimeout(() => {
        matchScorecardCache.delete(matchId);
    }, CACHE_DURATION).unref?.();

    return response.data;
};

module.exports = {
    getLiveMatches,
    getMatchDetails
};