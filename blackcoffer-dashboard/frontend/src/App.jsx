import React, { useEffect, useState } from "react";
import { getRecords, getFilterOptions, getStats } from "./api";
import Sidebar from "./components/Sidebar";
import SignalStrip from "./components/SignalStrip";
import IntensityBySector from "./components/charts/IntensityBySector";
import LikelihoodByRegion from "./components/charts/LikelihoodByRegion";
import RelevanceTrend from "./components/charts/RelevanceTrend";
import TopTopics from "./components/charts/TopTopics";
import TopCountries from "./components/charts/TopCountries";
import PestleDistribution from "./components/charts/PestleDistribution";

export default function App() {
  const [records, setRecords] = useState([]);
  const [options, setOptions] = useState({});
  const [selected, setSelected] = useState({});
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getFilterOptions()
      .then((res) => setOptions(res.data))
      .catch(() => setError("Could not load filter options. Is the API running?"));
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([getRecords(selected), getStats(selected)])
      .then(([recordsRes, statsRes]) => {
        setRecords(recordsRes.data);
        setStats(statsRes.data);
        setError(null);
      })
      .catch(() => setError("Could not reach the API. Make sure the backend server is running on port 5000."))
      .finally(() => setLoading(false));
  }, [selected]);

  const handleChange = (field, value) => {
    setSelected((prev) => ({ ...prev, [field]: value || undefined }));
  };

  const handleReset = () => setSelected({});

  return (
    <div className="app-shell">
      <header className="header">
        <div>
          <div className="mark">
            <span className="dot" />
            Signal
          </div>
          <div className="subtitle">Global insights dashboard — sector, region &amp; policy signals</div>
        </div>
        <div className="meta">source: jsondata.json · 1,000 records · MongoDB</div>
      </header>

      <SignalStrip stats={stats} />

      <Sidebar options={options} selected={selected} onChange={handleChange} onReset={handleReset} />

      <main className="main">
        {error && (
          <div className="empty-state">
            <h3>{error}</h3>
            <p>Start the backend with <code>npm start</code> in the backend folder, then reload this page.</p>
          </div>
        )}

        {!error && !loading && records.length === 0 && (
          <div className="empty-state">
            <h3>No records match these filters</h3>
            <p>Try clearing one or more filters from the sidebar.</p>
          </div>
        )}

        {!error && records.length > 0 && (
          <div className="charts-grid">
            <IntensityBySector records={records} />
            <LikelihoodByRegion records={records} />
            <TopTopics records={records} />
            <TopCountries records={records} />
            <PestleDistribution records={records} />
            <RelevanceTrend records={records} />
          </div>
        )}

        <p className="footer-note">Built for the Blackcoffer visualization dashboard assignment</p>
      </main>
    </div>
  );
}
