import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { avgByField } from "../../utils";

const tooltipStyle = {
  background: "#16203a",
  border: "1px solid #223055",
  borderRadius: 8,
  fontSize: 12,
  color: "#e7ecf7",
};

export default function IntensityBySector({ records }) {
  const data = avgByField(records, "sector", "intensity", 10);

  return (
    <div className="panel">
      <p className="panel-title">Average Intensity by Sector</p>
      <p className="panel-subtitle">Top 10 sectors by mean intensity score</p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#223055" horizontal={false} />
          <XAxis type="number" stroke="#8c9ab8" fontSize={11} />
          <YAxis dataKey="name" type="category" stroke="#8c9ab8" fontSize={11} width={120} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(242,169,59,0.08)" }} />
          <Bar dataKey="value" fill="#f2a93b" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
