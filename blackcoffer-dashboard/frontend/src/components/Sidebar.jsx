import React from "react";

const FIELD_LABELS = {
  end_year: "End year",
  topic: "Topic",
  sector: "Sector",
  region: "Region",
  pestle: "PEST category",
  source: "Source",
  country: "Country",
};

const FIELD_ORDER = ["end_year", "topic", "sector", "region", "pestle", "source", "country"];

export default function Sidebar({ options, selected, onChange, onReset }) {
  const activeEntries = Object.entries(selected).filter(([, v]) => v);

  return (
    <aside className="sidebar">
      <h2>Filters</h2>

      {activeEntries.length > 0 && (
        <div className="active-chips">
          {activeEntries.map(([field, value]) => (
            <button key={field} className="chip" onClick={() => onChange(field, "")} title="Click to clear">
              {FIELD_LABELS[field]}: {value} ✕
            </button>
          ))}
        </div>
      )}

      {FIELD_ORDER.map((field) => (
        <div className="filter-group" key={field}>
          <label htmlFor={field}>{FIELD_LABELS[field]}</label>
          <select id={field} value={selected[field] || ""} onChange={(e) => onChange(field, e.target.value)}>
            <option value="">All</option>
            {(options[field] || []).map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
          </select>
        </div>
      ))}

      <button className="reset-btn" onClick={onReset}>
        Reset all filters
      </button>
    </aside>
  );
}
