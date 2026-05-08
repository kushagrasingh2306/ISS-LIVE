import React from "react";
import NewsDashboard from "../components/News/NewsDashboard";

const Intelligence = ({ setContextData }) => {
  return (
    <div className="space-y-6 fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Intelligence</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Latest global space news and agency updates</p>
      </div>
      
      <NewsDashboard setContextData={setContextData} />
    </div>
  );
};

export default Intelligence;
