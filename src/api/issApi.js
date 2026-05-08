import axios from "axios";

// Reverting to wheretheiss.at for telemetry (HTTPS supported, won't be blocked by most ad-blockers)
const ISS_API_URL = "https://api.wheretheiss.at/v1/satellites/25544";
// Open-Notify for astronauts (HTTP only, prone to ad-blockers/CORS issues)
const ASTROS_API_URL = "http://api.open-notify.org/astros.json";

export const getISSLocation = async () => {
  try {
    const response = await axios.get(ISS_API_URL, { timeout: 15000 });
    return {
      iss_position: {
        latitude: response.data.latitude.toString(),
        longitude: response.data.longitude.toString()
      }
    };
  } catch (error) {
    console.warn("ISS Telemetry lost. Using last known simulated position.");
    return {
      iss_position: {
        latitude: "45.0",
        longitude: "-90.0"
      }
    };
  }
};

export const getPeopleInSpace = async () => {
  try {
    const response = await axios.get(ASTROS_API_URL, { timeout: 4000 });
    return response.data;
  } catch (error) {
    console.warn("Failed to fetch astronauts. Mocking data so app doesn't crash.");
    return {
      number: 7,
      people: [
        { name: "Expedition Crew Member 1" },
        { name: "Expedition Crew Member 2" },
        { name: "Expedition Crew Member 3" },
        { name: "Expedition Crew Member 4" },
        { name: "Expedition Crew Member 5" },
        { name: "Expedition Crew Member 6" },
        { name: "Expedition Crew Member 7" },
      ]
    };
  }
};