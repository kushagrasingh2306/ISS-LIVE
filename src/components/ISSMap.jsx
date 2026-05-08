import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import { motion } from 'framer-motion';

const ISSMap = ({ position, path }) => {
  if (!position) return null;
  const lat = Number(position.latitude);
  const lng = Number(position.longitude);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card dark:glass-card-dark rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 h-full min-h-[500px]"
    >
      <MapContainer
        center={[lat, lng]}
        zoom={3}
        className="w-full h-full z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <Marker position={[lat, lng]}>
          <Popup className="rounded-xl">
            <div className="p-2 space-y-1">
              <p className="font-bold text-slate-800">ISS Position</p>
              <p className="text-xs text-slate-500 font-mono">Lat: {lat.toFixed(4)}</p>
              <p className="text-xs text-slate-500 font-mono">Lng: {lng.toFixed(4)}</p>
            </div>
          </Popup>
        </Marker>

        <Polyline 
          positions={path} 
          pathOptions={{ color: '#3b82f6', weight: 3, opacity: 0.6, dashArray: '5, 10' }} 
        />
      </MapContainer>
    </motion.div>
  );
};

export default ISSMap;