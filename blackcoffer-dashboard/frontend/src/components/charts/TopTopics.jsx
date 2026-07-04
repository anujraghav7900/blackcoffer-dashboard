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

export default function TopTopics({ records }) {
  const data = countByField(records, "topic", 10);

  return (
    <div className="panel">
      <p className="panel-title">Most Discussed Topics</p>
      <p className="panel-subtitle">Top 10 topics by number of records</p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#223055" horizontal={false} />
          <XAxis type="number" stroke="#8c9ab8" fontSize={11} allowDecimals={false} />
          <YAxis dataKey="name" type="category" stroke="#8c9ab8" fontSize={11} width={110} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(79,209,197,0.08)" }} />
          <Bar dataKey="value" fill="#4fd1c5" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
