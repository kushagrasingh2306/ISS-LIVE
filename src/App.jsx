import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import DashboardLayout from "./components/Layout/DashboardLayout";
import Telemetry from "./pages/Telemetry";
import Intelligence from "./pages/Intelligence";
import Chatbot from "./components/Chatbot/Chatbot";

function App() {
  const [contextData, setContextData] = useState({
    location: null,
    speed: 0,
    people: null,
    latestNews: []
  });

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#fff',
            borderRadius: '12px',
          },
        }}
      />
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Telemetry setContextData={setContextData} />} />
          <Route path="/news" element={<Intelligence setContextData={setContextData} />} />
        </Route>
      </Routes>
      
      {/* Global AI Chatbot */}
      <Chatbot contextData={contextData} />
    </>
  );
}

export default App;