import { useState } from "react";
import { format, subDays } from "date-fns";

const WAREHOUSES = ["ALL", "WH-NORTH", "WH-SOUTH", "WH-EAST", "WH-WEST"];

export default function FiltersPanel({ onFilter }) {
  const today = format(new Date(), "yyyy-MM-dd");
  const monthAgo = format(subDays(new Date(), 30), "yyyy-MM-dd");

  const [from,      setFrom]      = useState(monthAgo);
  const [to,        setTo]        = useState(today);
  const [type,      setType]      = useState("ALL");
  const [warehouse, setWarehouse] = useState("ALL");

  function handleApply() {
    if (!from || !to) return alert("Date range is required.");
    onFilter({ from, to, type, warehouse });
  }

  return (
    <div className="filters-panel">
      <div className="filter-group">
        <label>From</label>
        <input type="date" value={from} onChange={e => setFrom(e.target.value)} />
      </div>
      <div className="filter-group">
        <label>To</label>
        <input type="date" value={to} onChange={e => setTo(e.target.value)} />
      </div>
      <div className="filter-group">
        <label>Type</label>
        <select value={type} onChange={e => setType(e.target.value)}>
          {["ALL", "IN", "OUT"].map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="filter-group">
        <label>Warehouse</label>
        <select value={warehouse} onChange={e => setWarehouse(e.target.value)}>
          {WAREHOUSES.map(w => <option key={w}>{w}</option>)}
        </select>
      </div>
      <button className="apply-btn" onClick={handleApply}>Apply Filters</button>
    </div>
  );
}