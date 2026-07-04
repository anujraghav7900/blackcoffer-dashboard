import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { countByField } from "../../utils";

const tooltipStyle = {
  background: "#16203a",
  border: "1px solid #223055",
  borderRadius: 8,
  fontSize: 12,
  color: "#e7ecf7",
};

export default function TopCountries({ records }) {
  const data = countByField(records, "country", 10);

  return (
    <div className="panel">
      <p className="panel-title">Top Countries by Record Count</p>
      <p className="panel-subtitle">Countries with the most matching records</p>
      {data.length === 0 ? (
        <div className="empty-state">
          <h3>No country data</h3>
          <p>Most records don't specify a country under this filter set.</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#223055" horizontal={false} />
            <XAxis type="number" stroke="#8c9ab8" fontSize={11} allowDecimals={false} />
            <YAxis dataKey="name" type="category" stroke="#8c9ab8" fontSize={11} width={120} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(155,140,242,0.08)" }} />
            <Bar dataKey="value" fill="#9b8cf2" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
