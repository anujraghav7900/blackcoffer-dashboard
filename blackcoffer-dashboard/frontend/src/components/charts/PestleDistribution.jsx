import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { countByField, CHART_COLORS } from "../../utils";

const tooltipStyle = {
  background: "#16203a",
  border: "1px solid #223055",
  borderRadius: 8,
  fontSize: 12,
  color: "#e7ecf7",
};

export default function PestleDistribution({ records }) {
  const data = countByField(records, "pestle", 9);

  return (
    <div className="panel">
      <p className="panel-title">PEST Category Mix</p>
      <p className="panel-subtitle">Record count by Political / Economic / Social / Technological category</p>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={2}>
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="#0b1120" />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 11, color: "#8c9ab8" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
