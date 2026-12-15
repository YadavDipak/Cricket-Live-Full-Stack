import axios from "axios";

const API_URL = "http://localhost:5000/api";

const cricketApi = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getLiveMatches = async () => {
  const response = await cricketApi.get("/cricket/live");

  return response.data;
};

export const getMatchDetails = async (matchId) => {
  const response = await cricketApi.get(`/cricket/${encodeURIComponent(matchId)}`);

  return response.data;
};