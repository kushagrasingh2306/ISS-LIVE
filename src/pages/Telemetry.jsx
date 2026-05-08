import React, { useEffect, useState } from "react";
import { getISSLocation, getPeopleInSpace } from "../api/issApi";
import { calculateDistance } from "../utils/haversine";
import ISSCard from "../components/ISSCard";
import ISSMap from "../components/ISSMap";
import SpeedChart from "../components/SpeedChart";
import { RefreshCw, AlertTriangle } from "lucide-react";

const Telemetry = ({ setContextData }) => {
  const [position, setPosition] = useState(null);
  const [path, setPath] = useState([]);
  const [speed, setSpeed] = useState(0);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [people, setPeople] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchISS = async () => {
    try {
      setError(false);
      const [data, peopleData] = await Promise.all([
        getISSLocation(),
        getPeopleInSpace()
      ]);

      const newPosition = data.iss_position;
      setPeople(peopleData);

      if (position) {
        const distance = calculateDistance(
          Number(position.latitude),
          Number(position.longitude),
          Number(newPosition.latitude),
          Number(newPosition.longitude)
        );

        const speedKmH = distance * 240;
        if (speedKmH > 0) {
          setSpeed(speedKmH.toFixed(2));
          setSpeedHistory((prev) => {
            const updated = [
              ...prev,
              {
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second:'2-digit' }),
                speed: Number(speedKmH.toFixed(2)),
              },
            ];
            return updated.slice(-30);
          });
        }
      }

      setPosition(newPosition);
      setPath((prev) => {
        const updated = [
          ...prev,
          [Number(newPosition.latitude), Number(newPosition.longitude)],
        ];
        return updated.slice(-15);
      });
      
      // Update global context for chatbot
      setContextData(prev => ({ ...prev, location: newPosition, speed, people: peopleData }));
      
    } catch (err) {
      console.error("Failed to fetch ISS data:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchISS();
    const interval = setInterval(fetchISS, 15000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !position) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <RefreshCw className="animate-spin text-blue-500" size={32} />
        <p className="text-slate-500 dark:text-slate-400 font-medium animate-pulse">Establishing Uplink...</p>
      </div>
    );
  }

  if (error && !position) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 max-w-md mx-auto text-center">
        <AlertTriangle className="text-red-500" size={48} />
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Uplink Failed</h2>
        <p className="text-slate-500 dark:text-slate-400">
          Could not establish connection with ISS telemetry servers. Please check your network and disable strict ad-blockers.
        </p>
        <button 
          onClick={() => { setLoading(true); fetchISS(); }}
          className="mt-4 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Live Telemetry</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Real-time ISS orbital tracking data</p>
        </div>
        <button 
          onClick={fetchISS}
          className="p-2 text-slate-500 hover:text-blue-500 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 transition-colors"
          title="Manual Refresh"
        >
          <RefreshCw size={20} className={loading ? "animate-spin text-blue-500" : ""} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6 flex flex-col">
          <ISSCard position={position} pathCount={path.length} speed={speed} people={people} />
          <div className="flex-1 min-h-[300px]">
            <SpeedChart speedHistory={speedHistory} />
          </div>
        </div>
        <div className="lg:col-span-2">
          <ISSMap position={position} path={path} />
        </div>
      </div>
    </div>
  );
};

export default Telemetry;
