import React from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { avgRelevanceByYear } from "../../utils";

const tooltipStyle = {
  background: "#16203a",
  border: "1px solid #223055",
  borderRadius: 8,
  fontSize: 12,
  color: "#e7ecf7",
};

export default function RelevanceTrend({ records }) {
  const data = avgRelevanceByYear(records);

  return (
    <div className="panel wide">
      <p className="panel-title">Relevance Trend Over Time</p>
      <p className="panel-subtitle">Average relevance score by year (end year, falling back to start year / published year)</p>
      {data.length === 0 ? (
        <div className="empty-state">
          <h3>No dated records in this selection</h3>
          <p>Try clearing the year or topic filter.</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ left: 0, right: 20 }}>
            <defs>
              <linearGradient id="relevanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4fd1c5" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#4fd1c5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#223055" vertical={false} />
            <XAxis dataKey="year" stroke="#8c9ab8" fontSize={11} />
            <YAxis stroke="#8c9ab8" fontSize={11} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="relevance" stroke="#4fd1c5" strokeWidth={2} fill="url(#relevanceFill)" />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
