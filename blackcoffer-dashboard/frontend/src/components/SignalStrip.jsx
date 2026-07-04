import React from "react";

export default function SignalStrip({ stats }) {
  const items = [
    { label: "Records matched", value: stats.total ?? "—", cls: "" },
    { label: "Avg intensity", value: stats.avgIntensity ?? "—", cls: "accent" },
    { label: "Avg likelihood", value: stats.avgLikelihood ?? "—", cls: "cyan" },
    { label: "Avg relevance", value: stats.avgRelevance ?? "—", cls: "violet" },
  ];

  return (
    <div className="signal-strip">
      {items.map((item) => (
        <div className="signal-item" key={item.label}>
          <div className="signal-label">{item.label}</div>
          <div className={`signal-value ${item.cls}`}>{item.value}</div>
        </div>
      ))}
    </div>
  );
}
